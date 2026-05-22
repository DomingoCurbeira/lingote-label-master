export interface Nutricion {
  calorias: number;    // kcal por 100g
  grasaTotal: number;  // g por 100g
  grasaSaturada: number; // g por 100g
  carbohidratos: number; // g por 100g
  azucares: number;    // g por 100g
  proteina: number;    // g por 100g
  sodio: number;      // mg por 100g
}

export interface ProductoEtiqueta {
  id: string;
  nombre: string;
  denominacion: string;
  ingredientes: string;
  alergenos: string;
  pesoNeto: string;
  registroSanitario: string;
  vidaUtilDias: number;
  conservacion: string;
  instrucciones: string;
  nutricion: Nutricion;
}

export const PRODUCTOS_DATA: ProductoEtiqueta[] = [
  // --- KITS COMPLETOS (PARA CAJA) ---
  {
    id: 'kit-supremo-gourmet',
    nombre: 'Lingote Supremo - Kit Gourmet',
    denominacion: 'Kit de comida preparada: Tortilla, Cerdo y Pinto',
    ingredientes: 'Tortilla de patata (Patata, Huevo pasteurizado, Aceite de girasol, Cebolla, Sal), Gallo pinto (Arroz, Frijol negro, Olores), Cerdo mechado (Cerdo, Sal, Especias).',
    alergenos: 'CONTIENE: HUEVO. LIBRE DE GLUTEN.',
    pesoNeto: '560 g',
    registroSanitario: 'AS-7890-26',
    vidaUtilDias: 10,
    conservacion: 'Manténgase refrigerado (0°C a 5°C).',
    instrucciones: 'Calentar los componentes por separado y ensamblar al gusto.',
    nutricion: {
      calorias: 155,
      grasaTotal: 7.8,
      grasaSaturada: 1.4, // ¡BAJA! Al quitar natilla se eliminan sellos
      carbohidratos: 16.2,
      azucares: 0.9,
      proteina: 6.8,
      sodio: 245
    }
  },
  // --- INSUMOS INDIVIDUALES (PARA BOLSA AL VACÍO) ---
  {
    id: 'insumo-tortilla-individual',
    nombre: 'Lingote de Tortilla de Patata',
    denominacion: 'Porción de tortilla española artesanal',
    ingredientes: 'Patata (papa), Huevo pasteurizado, Aceite de girasol, Cebolla, Sal.',
    alergenos: 'CONTIENE: HUEVO.',
    pesoNeto: '310 g',
    registroSanitario: 'AS-7891-26',
    vidaUtilDias: 15,
    conservacion: 'Manténgase refrigerado. Una vez abierto consumir en 48h.',
    instrucciones: 'Calentar en sartén 3 min por lado o microondas 2 min.',
    nutricion: {
      calorias: 144,
      grasaTotal: 8.0,
      grasaSaturada: 1.2,
      carbohidratos: 14.0,
      azucares: 0.8,
      proteina: 4.1,
      sodio: 184
    }
  },
  {
    id: 'insumo-pinto-gourmet',
    nombre: 'Gallo Pinto Gourmet',
    denominacion: 'Arroz y frijoles con técnica de autor',
    ingredientes: 'Arroz blanco, Frijol negro, Cebolla, Chile dulce, Ajo, Culantro, Sal, Aceite vegetal.',
    alergenos: 'LIBRE DE ALÉRGENOS.',
    pesoNeto: '150 g',
    registroSanitario: 'AS-7892-26',
    vidaUtilDias: 12,
    conservacion: 'Manténgase refrigerado. No congelar.',
    instrucciones: 'Calentar en sartén con una gota de agua o microondas 1.5 min.',
    nutricion: {
      calorias: 145,
      grasaTotal: 2.1,
      grasaSaturada: 0.3,
      carbohidratos: 26.5,
      azucares: 0.4,
      proteina: 5.2,
      sodio: 310 // Sello de sodio posible
    }
  },
  {
    id: 'insumo-cerdo-mechado',
    nombre: 'Cerdo Mechado al Horno',
    denominacion: 'Carne de cerdo desmechada en su jugo',
    ingredientes: 'Posta de cerdo, Cebolla, Ajo, Chile dulce, Sal, Especias naturales.',
    alergenos: 'LIBRE DE GLUTEN.',
    pesoNeto: '100 g',
    registroSanitario: 'AS-7893-26',
    vidaUtilDias: 10,
    conservacion: 'Manténgase refrigerado. No exponer al calor.',
    instrucciones: 'Regenerar en agua caliente (baño maría) o sartén tapado.',
    nutricion: {
      calorias: 210,
      grasaTotal: 12.4,
      grasaSaturada: 4.1,
      carbohidratos: 0.5,
      azucares: 0.0,
      proteina: 24.5,
      sodio: 380
    }
  },
  {
    id: 'cebolla-encurtida-frasco',
    nombre: 'Cebolla Morada Encurtida',
    denominacion: 'Cebolla artesanal en conserva ácida',
    ingredientes: 'Cebolla morada, Vinagre de caña blanca, Azúcar blanca, Sal, Pimienta gorda.',
    alergenos: 'LIBRE DE ALÉRGENOS.',
    pesoNeto: '250 g',
    registroSanitario: 'AS-7894-26',
    vidaUtilDias: 60,
    conservacion: 'Lugar fresco y seco. Refrigerar después de abierto.',
    instrucciones: 'Acompañamiento ideal para carnes y tacos.',
    nutricion: {
      calorias: 48,
      grasaTotal: 0.1,
      grasaSaturada: 0.0,
      carbohidratos: 11.4,
      azucares: 8.2,
      proteina: 0.8,
      sodio: 480
    }
  },
  {
    id: 'salsa-caribena',
    nombre: 'Salsa Caribeña de Autor',
    denominacion: 'Aderezo cremoso de coco y chile panameño',
    ingredientes: 'Mayonesa (Aceite de soya, Huevo, Vinagre, Sal), Crema de coco (Leche de coco, Azúcar), Chile panameño fresco, Culantro.',
    alergenos: 'CONTIENE: HUEVO Y SOYA.',
    pesoNeto: '250 ml',
    registroSanitario: 'AS-7895-26',
    vidaUtilDias: 20,
    conservacion: 'Manténgase siempre refrigerado (0°C a 5°C). No exponer al sol.',
    instrucciones: 'Ideal para acompañar lingotes, pescados o tacos.',
    nutricion: {
      calorias: 342,
      grasaTotal: 32.5,
      grasaSaturada: 8.4,
      carbohidratos: 12.1,
      azucares: 7.8,
      proteina: 1.1,
      sodio: 510
    }
  },
  {
    id: 'alioli-chipotle',
    nombre: 'Alioli de Chipotle Asado',
    denominacion: 'Salsa emulsionada de ajo y chile chipotle',
    ingredientes: 'Mayonesa (Aceite de soya, Huevo, Vinagre, Sal), Ajo fresco, Chile chipotle asado (Chile, Agua, Vinagre), Reducción balsámica (Vinagre de Módena, Azúcar), Perejil.',
    alergenos: 'CONTIENE: HUEVO, SOYA Y SULFITOS.',
    pesoNeto: '250 ml',
    registroSanitario: 'AS-7896-26',
    vidaUtilDias: 20,
    conservacion: 'Manténgase siempre refrigerado (0°C a 5°C).',
    instrucciones: 'Especial para Lingote Patrón, carnes rojas y hamburguesas.',
    nutricion: {
      calorias: 584,
      grasaTotal: 61.8,
      grasaSaturada: 9.2,
      carbohidratos: 4.5,
      azucares: 3.2,
      proteina: 1.4,
      sodio: 626
    }
  }
];

export const INFO_FABRICANTE = {
  nombre: "EL LINGOTE ESPAÑOL",
  propietario: "Domingo (Prototipo)",
  direccion: "Centro de Producción Gastronómica, Cartago, Costa Rica.",
  contacto: "WhatsApp: +(506) 8000-0000",
  origen: "HECHO EN COSTA RICA"
};
