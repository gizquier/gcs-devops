const request = require('supertest');
const { createApp } = require('../src/app');

describe('Integración HTTP real: creación, consulta, rechazo y aislamiento (RF-01 / RF-02)', () => {
  test('crea Cable HDMI (10), lista, rechaza stock -1 sin alterar estado y aísla instancias', async () => {
    const app = createApp();

    const resCrear = await request(app)
      .post('/productos')
      .send({ nombre: ' Cable HDMI ', stock: 10 })
      .expect(201);

    expect(resCrear.body).toEqual({
      id: 1,
      nombre: 'Cable HDMI',
      stock: 10
    });

    const resListar1 = await request(app).get('/productos').expect(200);
    expect(resListar1.body).toEqual([resCrear.body]);

    const resRechazo = await request(app)
      .post('/productos')
      .send({ nombre: 'Adaptador USB', stock: -1 })
      .expect(400);

    expect(resRechazo.body).toEqual({
      error: {
        codigo: 'VALIDACION',
        mensaje: expect.any(String)
      }
    });

    const resListar2 = await request(app).get('/productos').expect(200);
    expect(resListar2.body).toHaveLength(1);
    expect(resListar2.body).toEqual([resCrear.body]);

    const otraApp = createApp();
    await request(otraApp).get('/productos').expect(200, []);
  });

  test('maneja JSON malformado (400), cuerpo vacío (400), tipo no admitido (415) y ruta 404', async () => {
    const app = createApp();

    const rJson = await request(app)
      .post('/productos')
      .set('Content-Type', 'application/json')
      .send('{"nombre": "Router", stock: }')
      .expect(400);
    expect(rJson.body.error.codigo).toBe('JSON_INVALIDO');

    const rVacio = await request(app)
      .post('/productos')
      .set('Content-Type', 'application/json')
      .send('')
      .expect(400);
    expect(rVacio.body.error).toBeDefined();

    const rTipo = await request(app)
      .post('/productos')
      .set('Content-Type', 'text/plain')
      .send('nombre=Router&stock=5')
      .expect(415);
    expect(rTipo.body.error.codigo).toBe('TIPO_NO_SOPORTADO');

    const r404 = await request(app).get('/ruta-inexistente').expect(404);
    expect(r404.body.error.codigo).toBe('NO_ENCONTRADO');
  });
});
