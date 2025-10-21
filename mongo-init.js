(function () {
  const dbName = "amm_db";
  const admin = db.getSiblingDB("admin");
  const appdb = db.getSiblingDB(dbName);

  const user = "amm_user";
  const pwd = "amm_pass";

  const existing = appdb.getUser(user);
  if (!existing) {
    appdb.createUser({
      user,
      pwd,
      roles: [{ role: "readWrite", db: dbName }]
    });
    print(`✅ Usuario '${user}' creado en '${dbName}'`);
  } else {
    print(`ℹ️ Usuario '${user}' ya existía en '${dbName}'`);
  }

  const ensureCollection = (name) => {
    if (!appdb.getCollectionNames().includes(name)) {
      appdb.createCollection(name);
      print(`📦 Colección creada: ${name}`);
    }
  };

  ["municipios", "sensores", "lecturas", "predicciones", "alertas"].forEach(ensureCollection);

  if (appdb.municipios.countDocuments() === 0) {
    appdb.municipios.insertMany([
      { _id: 1, nombre: "Leticia", departamento: "Amazonas", poblacion: 48227, lat: -4.2153, lon: -69.9406 },
      { _id: 2, nombre: "Medellín", departamento: "Antioquia", poblacion: 2529403, lat: 6.2442, lon: -75.5812 },
      { _id: 3, nombre: "Arauca", departamento: "Arauca", poblacion: 85000, lat: 7.0847, lon: -70.7589 },
      { _id: 4, nombre: "Barranquilla", departamento: "Atlántico", poblacion: 1230892, lat: 10.9639, lon: -74.7964 },
      { _id: 5, nombre: "Quibdó", departamento: "Chocó", poblacion: 129237, lat: 5.6947, lon: -76.6612 },
      { _id: 6, nombre: "Riohacha", departamento: "La Guajira", poblacion: 188014, lat: 11.5444, lon: -72.9072 },
      { _id: 7, nombre: "Villavicencio", departamento: "Meta", poblacion: 531275, lat: 4.142, lon: -73.6266 },
      { _id: 8, nombre: "Cúcuta", departamento: "Norte de Santander", poblacion: 777106, lat: 7.8939, lon: -72.5078 },
      { _id: 9, nombre: "Sincelejo", departamento: "Sucre", poblacion: 305000, lat: 9.3047, lon: -75.3978 },
      { _id: 10, nombre: "Yopal", departamento: "Casanare", poblacion: 168433, lat: 5.3378, lon: -72.3959 }
    ]);
    print("✅ Municipios insertados");
  }

  if (appdb.sensores.countDocuments() === 0) {
    appdb.sensores.insertMany([
      { _id: 1, tipo: "Temperatura", unidad: "°C", municipioId: 1 },
      { _id: 2, tipo: "Humedad", unidad: "%", municipioId: 1 },
      { _id: 3, tipo: "Lluvia", unidad: "mm", municipioId: 2 },
      { _id: 4, tipo: "Temperatura", unidad: "°C", municipioId: 2 },
      { _id: 5, tipo: "Calidad del aire", unidad: "AQI", municipioId: 3 },
      { _id: 6, tipo: "Temperatura", unidad: "°C", municipioId: 3 },
      { _id: 7, tipo: "Humedad", unidad: "%", municipioId: 4 },
      { _id: 8, tipo: "Lluvia", unidad: "mm", municipioId: 5 },
      { _id: 9, tipo: "Temperatura", unidad: "°C", municipioId: 6 },
      { _id: 10, tipo: "Humedad", unidad: "%", municipioId: 6 }
    ]);
    print("✅ Sensores insertados");
  }

  if (appdb.lecturas.countDocuments() === 0) {
    function generarLecturas(sensorId, dias) {
      const arr = [];
      const now = new Date();
      for (let i = 0; i < dias; i++) {
        arr.push({
          sensorId,
          fecha: new Date(now.getTime() - i * 24 * 60 * 60 * 1000),
          valor: Math.round(Math.random() * 100 * 100) / 100
        });
      }
      return arr;
    }
    let lecturas = [];
    for (let i = 1; i <= 10; i++) lecturas = lecturas.concat(generarLecturas(i, 60));
    appdb.lecturas.insertMany(lecturas);
    print(`✅ Lecturas insertadas: ${lecturas.length}`);
  }

  if (appdb.predicciones.countDocuments() === 0) {
    const enfermedades = ["Dengue","Chikungunya","Leishmaniasis","Zika","Malaria","Helmintiasis","Tracoma","Oncocercosis","Chagas","Teniasis"];
    const preds = [];
    for (let i = 0; i < 100; i++) {
      const municipioId = Math.ceil(Math.random() * 10);
      const enfermedad = enfermedades[Math.floor(Math.random() * enfermedades.length)];
      const prob = Math.round((Math.random() * 0.7 + 0.2) * 100) / 100;
      const fecha = new Date(2025, 9, 20 - Math.floor(Math.random() * 10));
      preds.push({
        municipioId,
        enfermedad,
        fechaPrediccion: fecha,
        probabilidad: prob,
        tendencia: Math.random() > 0.5 ? "Alza" : "Estable",
        casosEstimados: Math.floor(Math.random() * 80 + 10)
      });
    }
    appdb.predicciones.insertMany(preds);
    print(`✅ Predicciones insertadas: ${preds.length}`);

    if (appdb.alertas.countDocuments() === 0) {
      const al = preds
        .filter(p => p.probabilidad > 0.7)
        .map(p => ({
          municipioId: p.municipioId,
          enfermedad: p.enfermedad,
          nivel: "Alto",
          mensaje: `Riesgo elevado de ${p.enfermedad} en municipio ${p.municipioId}.`,
          fecha: p.fechaPrediccion,
          resuelta: false
        }));
      if (al.length) appdb.alertas.insertMany(al);
      print(`✅ Alertas insertadas: ${al.length}`);
    }
  }

  appdb.municipios.createIndex({ nombre: 1 });
  appdb.sensores.createIndex({ municipioId: 1 });
  appdb.lecturas.createIndex({ sensorId: 1, fecha: -1 });
  appdb.predicciones.createIndex({ municipioId: 1, enfermedad: 1 });
  appdb.alertas.createIndex({ municipioId: 1 });

  print("🎯 Inicialización AMM finalizada");
})();
