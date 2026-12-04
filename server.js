const fastify = require('fastify')()

//Ansluter till databasen
fastify.register(require('@fastify/mysql'), {
  promise: true,
  connectionString: 'mysql://root@localhost/resor'
});

//Hämtar resmålen
fastify.get('/resmal', async (request, reply) => {
    const [rows] = await fastify.mysql.query('SELECT * FROM resmal');
    return rows;
});

fastify.post('/resmal', async (request, reply) => {
    const { resmal, ar, besokt } = request.body;

    const [result] = await fastify.mysql.query(
        'INSERT INTO resmal (resmal, ar, besokt) VALUES (?, ?, ?)',
        [resmal, ar, besokt]
    );

    return reply.code(201).send({
        id: result.insertID,
        resmal,
        ar,
        besokt
    });
});


fastify.listen({ port: 3000 }, err => {
  if (err) throw err
  console.log(`Servern körs på port ${fastify.server.address().port}`)
});