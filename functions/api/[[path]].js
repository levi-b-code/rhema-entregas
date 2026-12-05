export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const path = url.pathname.replace(/^\/api\/?/, "");
  const headers = { "Content-Type": "application/json", "Cache-Control": "no-store" };
  const json = (data, status=200) => new Response(JSON.stringify(data), {status, headers});
  try {
    if (request.method === "GET" && path === "state") {
      const [orders, drivers] = await Promise.all([
        env.DB.prepare("SELECT * FROM orders ORDER BY created_at ASC").all(),
        env.DB.prepare("SELECT * FROM drivers ORDER BY created_at ASC").all()
      ]);
      return json({orders: orders.results, drivers: drivers.results});
    }
    if (request.method === "POST" && path === "orders") {
      const b = await request.json();
      if (!b.name || !b.address || !b.phone || !Number(b.meals)) return json({error:"Dados obrigatórios ausentes"},400);
      const id = crypto.randomUUID();
      let driverId = b.driverId || null;
      if (!driverId) {
        const d = await env.DB.prepare("SELECT id FROM drivers WHERE global=1 ORDER BY (SELECT COUNT(*) FROM orders WHERE orders.driver_id=drivers.id AND status='pending') ASC LIMIT 1").first();
        driverId = d?.id || null;
      }
      await env.DB.prepare("INSERT INTO orders (id,name,phone,address,meals,notes,driver_id,status,created_at) VALUES (?,?,?,?,?,?,?,?,?)")
        .bind(id,b.name,b.phone,b.address,Number(b.meals),b.notes||"",driverId,"pending",new Date().toISOString()).run();
      return json({id,driverId},201);
    }
    if (request.method === "POST" && path === "drivers") {
      const b = await request.json();
      if (!b.name) return json({error:"Nome obrigatório"},400);
      const id=crypto.randomUUID();
      await env.DB.prepare("INSERT INTO drivers (id,name,capacity,global,created_at) VALUES (?,?,?,?,?)")
        .bind(id,b.name,Number(b.capacity)||60,b.global?1:0,new Date().toISOString()).run();
      return json({id},201);
    }
    if (request.method === "PATCH" && path.startsWith("orders/")) {
      const id=path.split("/")[1], b=await request.json();
      if (b.status!=="delivered") return json({error:"Status inválido"},400);
      const result=await env.DB.prepare("UPDATE orders SET status='delivered', delivered_at=? WHERE id=? AND status='pending'")
        .bind(new Date().toISOString(),id).run();
      return result.meta.changes ? json({ok:true}) : json({error:"Pedido não encontrado ou já concluído"},404);
    }
    return json({error:"Rota não encontrada"},404);
  } catch (e) { return json({error:"Erro interno",detail:e.message},500); }
}