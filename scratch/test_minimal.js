const text = "379622 - 360 CLIMATIZA SOCIEDAD LIMITADA.\nConstitución. Comienzo de operaciones: 9.08.24. Objeto social: Actividad Principal:- Fontanería e instalaciohes de sistemas de\ncalefacción y aire acondicionado.CNAE: 4322Otras Actividades:- Instalaciones eléctricas. CNAE: 4321.- Otras instalaciones en obras\nde construcción. CNAE 4329- Otras actividades de construcción especializada n.c.o.p. CNAE: 43. Domicilio: C/ PARIS, 9 bajo F 02005\n(ALBACETE). Capital: 9.000,00 Euros. Nombramientos. Adm. Solid.: AROCA ROMERO JOSE ALBERTO;JARA CONTRERAS\nJUAN MANUEL. Datos registrales. S 8 , H AB 30883, I/A 1 (27.08.24).\n379623 - MONTEALTO DEL CASTILLO SOCIEDAD LIMITADA.\nConstitución. Comienzo de operaciones: 8.08.";

const r1 = /(\d{5,7}\s*-\s*[^.\n]+)\.\s*(Constituci[óo]n\.[\s\S]*?)(?=\n\d{5,7}\s*-\s*[A-ZÁÉÍÓÚÑ0-9]|$)/gi;

const match = r1.exec(text);
console.log('Match full text length:', match[0].length);
console.log('Match group 1:', JSON.stringify(match[1]));
console.log('Match group 2:', JSON.stringify(match[2]));
