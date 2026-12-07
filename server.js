const fastify = require('fastify')()

//Ansluter till databasen
fastify.register(require('@fastify/mysql'), {
    promise: true,
    connectionString: 'mysql://root@localhost/resor'
});

//Hämtar alla resmålen
fastify.get('/resmal', async (request, reply) => {
    const [rows] = await fastify.mysql.query('SELECT * FROM resmal');
    return rows;
});

//Hämta specifikt resmål
fastify.get('/resmal/:id', async (request, reply) => {
    const id = Number(request.params.id);
    const [rows] = await fastify.mysql.query(
        'SELECT * FROM resmal WHERE id = ?', [id]
    );

    if (rows.length === 0) {
        return reply.code(404).send({
            message: "Resmålet finns inte"
        });
    }
    return rows[0];
});

//Lägga till nytt resmål
fastify.post('/resmal', async (request, reply) => {
    const { resmal, ar, besokt } = request.body;

    const [result] = await fastify.mysql.query(
        'INSERT INTO resmal (resmal, ar, besokt) VALUES (?, ?, ?)',
        [resmal, ar, besokt]
    );

    return reply.code(201).send({
        id: result.insertId,
        resmal,
        ar,
        besokt
    });
});


//Uppdatera befintligt resmål
fastify.put('/resmal/:id', async (request, reply) => {
    const id = Number(request.params.id);
    const { resmal, ar, besokt } = request.body;

    const [result] = await fastify.mysql.query(
        'UPDATE resmal SET resmal = ?, ar = ?, besokt = ? WHERE id = ?',
        [resmal, ar, besokt, id]
    );

    if (result.affectedRows === 0) {
        return reply.code(404).send({
            message: "Resmålet finns inte!"
        });
    }

    return { message: "Resmålet är uppdaterat!" };
});

fastify.delete('/resmal/:id', async (request, reply) => {
    const id = Number(request.params.id);
    const [result] = await fastify.mysql.query(
        'DELETE FROM resmal WHERE id = ?', [id]
    );

    if (result.affectedRows === 0) {
        return reply.code(404).send({
            message: "Resmålet finns inte!"
        });
    }

    return { message: "Resmålet har raderats!"};
});

fastify.listen({ port: 3000 }, err => {
    if (err) throw err
    console.log(`Servern körs på port ${fastify.server.address().port}`)
});