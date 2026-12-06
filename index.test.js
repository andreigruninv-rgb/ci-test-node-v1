
const request = require('supertest');
const { app, close } = require('./index');

describe('Test API REST Express', () => {

    test('GET / deve restituire Hello World', async () => {
        const response = await request(app).get('/');

        expect(response.status).toBe(200);
        expect(response.body).toEqual({
            message: 'Hello World'
        });
    });

    test('GET /client deve restituire Hello Client', async () => {
        const response = await request(app).get('/client');

        expect(response.status).toBe(200);
        expect(response.body).toEqual({
            message: 'Hello Client'
        });
    });

    afterAll(async () => {
        await close();
    });

});
