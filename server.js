const fastify = require('fastify')()

fastify.register(require('@fastify/cors'), {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'DELETE']
});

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
    const { resmal, ar, besokt } = request.body || {}; 

    //Validerar data
    if (typeof resmal !== 'string' || resmal.trim() === '' || resmal.length > 100) {
        return reply.code(400).send({
            message: "Du måste skriva ett resmål"
        });
    }

    if (!Number.isInteger(ar)) {
        return reply.code(400).send({
            message: "Du måste skriva ett årtal"
        });
    }

    if (typeof besokt !== 'boolean') {
        return reply.code(400).send({
            message: "Du måste ange om du varit på resmålet eller inte"
        });
    }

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
    const { resmal, ar, besokt } = request.body || {};

    if (typeof resmal !== 'string' || resmal.trim() === '' || resmal.length > 100) {
        return reply.code(400).send({
            message: "Du måste skriva ett resmål som är maximalt 100 tecken"
        });
    }

    if (!Number.isInteger(ar)) {
        return reply.code(400).send({
            message: "Du måste skriva ett årtal"
        });
    }

    if (typeof besokt !== 'boolean') {
        return reply.code(400).send({
            message: "Du måste ange om du besökt resmålet eller inte!"
        });
    }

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

//Raderar ett resmål baserat på id:t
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

//Startar servern på port 3000
fastify.listen({ port: 3000 }, err => {
    if (err) throw err
    console.log(`Servern körs på port ${fastify.server.address().port}`)
});