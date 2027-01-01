const ALLOWED_ROLES = new Set(["owner", "admin", "editor"]);
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function getOrigin(req) {
  const proto = req.headers["x-forwarded-proto"] || "https";
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  if (host) return `${proto}://${host}`;
  return process.env.APP_URL || "https://axis-hub-henna.vercel.app";
}

module.exports = async function handler(req, res) {
  res.setHeader("X-Content-Type-Options", "nosniff");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const supabaseUrl = (process.env.SUPABASE_URL || "").replace(/\/$/, "");
  const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY || "";
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

  if (!supabaseUrl || !publishableKey) {
    return res.status(503).json({ error: "Configuração do Supabase ausente no servidor." });
  }
  if (!serviceRoleKey) {
    return res.status(503).json({
      error: "SUPABASE_SERVICE_ROLE_KEY não configurada na Vercel. Adicione a chave secreta nas Environment Variables do projeto axis-hub.",
    });
  }

  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
  if (!token) {
    return res.status(401).json({ error: "Sessão MasterADM obrigatória." });
  }

  try {
    // 1. Validate caller JWT with Supabase Auth
    const userRes = await fetch(`${supabaseUrl}/auth/v1/user`, {
      headers: {
        apikey: publishableKey,
        Authorization: `Bearer ${token}`,
      },
    });
    if (!userRes.ok) {
      return res.status(401).json({ error: "Token inválido ou expirado. Faça login novamente." });
    }
    const caller = await userRes.json();
    if (!caller || !caller.id) {
      return res.status(401).json({ error: "Usuário não autenticado." });
    }

    // 2. Verify caller is in public.master_admins
    const adminHeaders = {
      apikey: serviceRoleKey,
      Authorization: `Bearer ${serviceRoleKey}`,
      "Content-Type": "application/json",
    };

    const maRes = await fetch(
      `${supabaseUrl}/rest/v1/master_admins?user_id=eq.${encodeURIComponent(caller.id)}&select=user_id`,
      { headers: adminHeaders }
    );
    const maRows = maRes.ok ? await maRes.json() : [];
    if (!Array.isArray(maRows) || maRows.length === 0) {
      return res.status(403).json({ error: "Apenas MasterADM pode convidar lojistas." });
    }

    // 3. Parse & validate payload
    const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
    const email = String(body.email || "").trim().toLowerCase();
    const storeId = String(body.storeId || "").trim();
    const role = String(body.role || "admin").trim().toLowerCase();

    if (!email || !email.includes("@") || email.length > 254) {
      return res.status(400).json({ error: "Informe um e-mail válido." });
    }
    if (!UUID_RE.test(storeId)) {
      return res.status(400).json({ error: "Selecione uma loja válida." });
    }
    if (!ALLOWED_ROLES.has(role)) {
      return res.status(400).json({ error: "Permissão inválida (use owner, admin ou editor)." });
    }

    // 4. Send Supabase Auth invite email redirecting to /redefinir-senha.html
    const redirectTo = `${getOrigin(req)}/redefinir-senha.html`;
    const inviteRes = await fetch(
      `${supabaseUrl}/auth/v1/invite?redirect_to=${encodeURIComponent(redirectTo)}`,
      {
        method: "POST",
        headers: adminHeaders,
        body: JSON.stringify({
          email,
          data: { store_id: storeId, role },
        }),
      }
    );

    const invitePayload = await inviteRes.json().catch(() => ({}));
    if (!inviteRes.ok) {
      const msg = invitePayload.msg || invitePayload.message || invitePayload.error_description || "Falha ao enviar convite no Supabase Auth.";
      return res.status(inviteRes.status >= 400 && inviteRes.status < 500 ? inviteRes.status : 502).json({ error: msg });
    }

    const invitedUserId = invitePayload.id || (invitePayload.user && invitePayload.user.id) || null;

    // 5. Register invite in public.store_admin_invites
    await fetch(`${supabaseUrl}/rest/v1/store_admin_invites`, {
      method: "POST",
      headers: { ...adminHeaders, Prefer: "return=minimal" },
      body: JSON.stringify({
        store_id: storeId,
        email,
        role,
        invited_by: caller.id,
        status: "pending",
      }),
    });

    // 6. Link invited user in public.store_admins so RLS grants store access immediately after password setup
    if (invitedUserId) {
      await fetch(`${supabaseUrl}/rest/v1/store_admins`, {
        method: "POST",
        headers: { ...adminHeaders, Prefer: "resolution=merge-duplicates,return=minimal" },
        body: JSON.stringify({
          user_id: invitedUserId,
          store_id: storeId,
          role,
        }),
      });
    }

    return res.status(200).json({
      ok: true,
      email,
      storeId,
      role,
      userId: invitedUserId,
      redirectTo,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Erro interno ao convidar lojista." });
  }
};
