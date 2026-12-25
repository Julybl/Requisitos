/* =========================================================
   CHARACTER REQUIREMENTS DATABASE
   SCRIPT.JS
   ========================================================= */


/* =========================================================
   01. CHARACTER DATA
   ========================================================= */

const characters = [

   {
        id: "tsubasa",
        name: "Tsubasa Ozora",

        normal: [
            "Drive Shot",
            "Chilena Milagrosa",
            "Intercepción V3",
            "Regate Lateral",
            "Tiro con efecto a larga distancia",
            "Twin Shot (Misaki)",
            "Snowboard Dribble",
            "Wing Interception",
            "Angelical Slinding",
            "Charging Jump",
            "Cortina Aurora",
            "Danza Aurora",
            "Wing Shot",
            "3D Shot",
            "Tiro Deslizante",
            "Duo de oro del Nankatsu",
            "Tiro Triple Gimnastico",
            "Super Speciality Overhead",
            "Pase en caída",
            "Contra Remate Fénix con efecto (Hyuga - Xiao)",
            "Defensa Submarino",
            "Pase Paso Rápido",
            "Pase corta cesped",
            "Pase con efecto volador",
            "Pase con efecto",
            "Giro Santana",
            "Giro Rivaul",
            "Elevación de Tacón",
            "Post-Rebound Overhead kick"
        ],

        special: [
            {
                text: "Duo de oro de Japón (Hyuga)",
                star: false,
                crossed: true
            },
            {
                text: "High Speed Tornado Sky Alpha (Misaki)",
                star: false,
                crossed: true
            },
            {
                text: "La Coruna Beach Atlantic O.S.S",
                star: false,
                crossed: true
            },
            {
                text: "Tiro Con Efecto De Roberto",
                star: false,
                crossed: true
            },
            {
                text: "Counter Arrow Shot",
                star: false,
                crossed: true
            },
            {
                text: "Paracaidista Radical",
                star: false,
                crossed: true
            },
            {
                text: "Leyenda de Cataluña",
                star: false,
                crossed: true
            },
            {
                text: "Intercepción Giratoria en Chilena",
                star: false,
                crossed: true
            },
            {
                text: "Tiro con Efecto Volador Zoid",
                star: false,
                crossed: true
            },
            {
                text: "Tiro con Efecto Fenix",
                star: false,
                crossed: true
            },
            {
                text: "Dupla de oro (Misaki)",
                star: true,
                crossed: true
            },
            {
                text: "Drive Shot",
                star: true,
                crossed: true
            },
            {
                text: "Double Asistencias Full Metal Phantom (Misaki, Shingo)",
                star: true,
                crossed: true
            }
        ]
    },


   {
        id: "izawa",
        name: "Mamoru Izawa",

        normal: [
            "Intercepción de Salto Frontal",
            "Trío del Shutetsu (Taki, Teppei)",
            "Disparo del Trío del Shutetsu (Taki, Teppei)",
            "Cutting Sliding",
            "Slalom de Alta Velocidad",
            "Cracking Pass",
            "Barrida Divina",
            "Cabezazo en Picado de 5 Metros",
            "Pase Deslizante",
            "Cabezazo de Salto Alto",
            "Regate con finta",
            "Demuestren de que están hechos",
            "Demostración de calidad",
            "Pase Corta cesped",
            "Disparo Milagroso",
            "Súper Cabezazo Aéreo",
            "Despeje aéreo"
        ],

        special: [
            {
                text: "Ataque Inesperado",
                star: false,
                crossed: true
            },
            {
                text: "Unmatched Interception",
                star: false,
                crossed: true
            },
            {
                text: "Potenciación de disparo",
                star: false,
                crossed: true
            },
            {
                text: "Jaula de pajaros",
                star: false,
                crossed: true
            },
            {
                text: "Long Straight Tackle",
                star: true,
                crossed: true
            }
        ]
    },

   {
        id: "taki",
        name: "Taki Hajime",

        normal: [
            "Disparo Veloz",
            "Trío del Shutetsu (Izawa, Teppei)",
            "Duo de Plata (Izawa, Teppei)",
            "Balazo",
            "Cruzado Bestial",
            "Regate Ace"
        ],

        special: [
            {
                text: "Cabezazo Furtivo",
                star: false,
                crossed: true
            },
            {
                text: "Aceleración en carrera",
                star: false,
                crossed: true
            },
            {
                text: "Entrada de Taki",
                star: false,
                crossed: true
            },
            {
                text: "Regate en linea recta",
                star: true,
                crossed: true
            }
        ]
    },

    {
        id: "hyuga",
        name: "Kojiro Hyuga",

        normal: [
            "Neo Tiger Shot",
            "Regate en linea recta",
            "Regate del Tigre",
            "Chilena del Tigre",
            "Intercepción del Tigre",
            "Volea del Tigre",
            "Raiju Shot",
            "Jumping Tiger Heaver",
            "Feroz entrada del Tigre",
            "Tiger Diving Header",
            "Neo Tiro del Tigre invicto",
            "Jumping Raiju Shot (Tsubasa)",
            "Pase del tigre",
            "Tenacidad post jugada",
            "Pase Raiju",
            "Tiro Raiju en picada (Jito)",
            "Curioso tiro del tigre",
            "Raiju Shot en carrera",
            "Regate del Tigre Pesado",
            "Motivación en duo (Aoi)",
            "¡Hazte un lado!",
            "Avance imparable",
            "Regate asesino",
            "Diving Tackle",
            "Chilena del Tigre Imparable",
            "Chilena del Tigre en Picado",
        ],

        special: [
            {
                text: "Raiju Shot (Blanquinegro)",
                star: false,
                crossed: true
            },
            {
                text: "Tigre Mellizo con efecto",
                star: false,
                crossed: true
            },
            {
                text: "Feroz rugido del tigre",
                star: false,
                crossed: true
            },
            {
                text: "Tiro del Tigre Final",
                star: false,
                crossed: true
            },
            {
                text: "Tiro del tigre demencial",
                star: false,
                crossed: true
            },
            {
                text: "Chilena Raiju",
                star: false,
                crossed: true
            },
            {
                text: "Stormy Resurrection",
                star: false,
                crossed: true
            },
            {
                text: "Flash Raiju Shot (Tsubasa, Misaki)",
                star: false,
                crossed: true
            },
            {
                text: "Chilena del Tigre en 2 fases",
                star: false,
                crossed: true
            },
            {
                text: "Lighting Tiger Volley",
                star: false,
                crossed: true
            },
            {
                text: "Dragon's Tiger Shot (Hino)",
                star: false,
                crossed: true
            },
            {
                text: "Contraremate Tigre",
                star: false,
                crossed: true
            },
            {
                text: "Tiro del Tigre Zoid",
                star: false,
                crossed: true
            },
            {
                text: "Invencible Raiju Shot",
                star: false,
                crossed: true
            },
            {
                text: "Tiro del Tigre (40)",
                star: false,
                crossed: true
            },
            {
                text: "Rey Tigre",
                star: false,
                crossed: true
            },
            {
                text: "★Tiger Shot★",
                star: true,
                crossed: true
            },
            {
                text: "★Heaven Spitting Raiju Shot★",
                star: true,
                crossed: true
            },
        ]
    },


   {
        id: "sawada",
        name: "Takeshi Sawada",

        normal: [
            "Fast Step Dribble",
            "Perfect Control Pass",
            "Technical Cross",
            "Solid Shot",
            "Meiwa's Duo (Hyuga)",
            "Solid Pass",
            "Sudden Turn Pass",
            "Low Intercept",
            "Regate súper técnico",
            "Pase rápido",
            "Apoyo de disparo",
            "Nueva combinación",
            "Juego debutante"
        ],

        special: [
            {
                text: "Toho's Golden Duo (Hyuga)",
                star: false,
                crossed: true
            },
            {
                text: "Thrust Tackle",
                star: false,
                crossed: true
            },
            {
                text: "Toho's Twin Shot (Hyuga)",
                star: false,
                crossed: true
            },
            {
                text: "Toho's Academy Duo Relentics Atacck (Sorimachi)",
                star: false,
                crossed: true
            },
            {
                text: "Tenacious Ball Keeping Pass",
                star: true,
                crossed: true
            }
        ]
    },


  {
        id: "wakashimazu",
        name: "Ken Wakashimazu",

        normal: [
            "Back Kick",
            "Double Karate Defense Punch",
            "Wakado-Ryu Defensive Chop",
            "Solid Block",
            "Wakado-Ryu Crescent Kick",
            "Salto Triangular",
            "Blocaje Asesino",
            "Remate Sorpresivo",
            "Pase super largo",
            "Blocaje en caída",
            "Despeje en disparo",
            "Despeje en golpe",
            "Salvada Triangular",
        ],

        special: [
            {
                text: "Desesperate Defensive Chop",
                star: false,
                crossed: true
            },
            {
                text: "Salida Explosiva",
                star: false,
                crossed: true
            },
            {
                text: "Agresive Diving Catch",
                star: false,
                crossed: true
            },
            {
                text: "★Wakado-Ryu High Jump Kick Catch★",
                star: true,
                crossed: true
            },
            {
                text: "★Reconvertir a Delantero★",
                star: true,
                crossed: true
            },
        ]
    },
    {
        id: "wakashimazu-del",
        name: "Ken Wakashimazu (Del)",

        normal: [
            "Duo Wakado Ryu (Nitta)",
            "Patada Aerea Inversa Wakado Ryu",
            "Regate diestro",
            "Duo de ensueño de Meiwa (Hyuga)",
            "Wakado-Ryu Phantasmal Kick",
            "Wakado Ryu Match Kick",
            "Entrada nueva",
            "Pase de remate",
            "Entrada de Jugador",
            "Remate de cabeza super alto",
        ],

        special: [
            {
                text: "Ultimate Wakado Ryu Reverse Aereal Topspin Kick",
                star: false,
                crossed: true
            },
            {
                text: "★Ultimate Technique: Protean Dimension Falcon Kick (Nitta)★",
                star: true,
                crossed: true
            },
        ]
    },

   {
        id: "sorimachi",
        name: "Kazuki Sorimachi",

        normal: [
            "Remate de Chilena",
            "Tiro esfumado",
            "Intercepción Sensitiva",
            "Volea de Salto Alto",
            "Paso Afilado",
            "Unreleating Header",
            "Paso Ágil",
            "Intercepción Perspicaz",
            "Remate aéreo",
            "Delantero de apoyo"
        ],

        special: [
            {
                text: "Trinidad del Toho (Hyuga, Sawada)",
                star: false,
                crossed: true
            },
            {
                text: "Tiro Impacto Central",
                star: false,
                crossed: true
            },
            {
                text: "¡El fútbol es un deporte en equipo!",
                star: false,
                crossed: true
            },
            {
                text: "Ofensiva nuevo delantero",
                star: false,
                crossed: true
            },
            {
                text: "Combinación Artilleros del Toho (Hyuga)",
                star: true,
                crossed: true
            }
        ]
    },


  {
        id: "morisaki",
        name: "Yuzo Morisaki",

        normal: [
            "Puñetazo GGK",
            "Puñetazo Feroz",
            "Atajada Garra",
            "GGK Catch",
            "Atajada Super Fina",
            "Salvada Super Divina",
            "Blocaje cerrado"
        ],

        special: [
            {
                text: "Atajada Súper Garra G.K",
                star: false,
                crossed: true
            },
            {
                text: "Bloqueo mandibular",
                star: false,
                crossed: true
            },
            {
                text: "Lo Tengo Jaja",
                star: false,
                crossed: true
            },
            {
                text: "¡Que me dé en algún sitio! ¡¡Por Favor!!",
                star: true,
                crossed: true
            }
        ]
    },


  {
        id: "misaki",
        name: "Taro Misaki",

        normal: [
            "Tenacious Last Pass",
            "Excellent Artistic Dribble",
            "Boomerang Shot",
            "Double Diving Header",
            "Intercepción Chilena",
            "Magnificent Dribble",
            "Twin Shot (Tsubasa)",
            "Magnificent Intercepction",
            "Duo Champagne (Cualquier Francés)",
            "Tiki-Taka Japonés",
            "Chilena Melliza",
            "Giro de Misaki",
            "Neo tiro Mellizo (Tsubasa)"
        ],

        special: [
            {
                text: "Artistic Touch Step",
                star: false,
                crossed: true
            },
            {
                text: "Flash Raiju Shot (Hyuga, Tsubasa)",
                star: false,
                crossed: true
            },
            {
                text: "Golden Twin Shot (Tsubasa)",
                star: false,
                crossed: true
            },
            {
                text: "Esto aún no acaba.",
                star: false,
                crossed: true
            },
            {
                text: "Tiro S.S.S Zoid",
                star: false,
                crossed: true
            },
            {
                text: "S.S.S",
                star: false,
                crossed: true
            },
            {
                text: "High Speed Tornado SKY Alpha (Tsubasa)",
                star: true,
                crossed: true
            },
            {
                text: "S.S.S.S",
                star: true,
                crossed: true
            },
            {
                text: "Duo De Oro de Japón (Tsubasa)",
                star: true,
                crossed: true
            }
        ]
    },


    {
        id: "ishizaki",
        name: "Ryo Ishizaki",

        normal: [
            "¿Drive Shot?",
            "Regate Espectacular",
            "Pase Facial",
            "Pase Fuerte",
            "Pase Espectacular",
            "Ape Pass",
            "¿Trío de Oro? (Tsubasa, Misaki)",
            "Entrada obstinada",
            "Doble Defensa Obstinada (Urabe)",
            "Nuevo Bloqueo Facial",
            "Intercepción de Salto Facial",
            "Skylab Face Block (Jito)",
        ],

        special: [
            {
                text: "Rainbow Flick",
                star: false,
                crossed: true
            },
            {
                text: "Sliding Slide Steal",
                star: false,
                crossed: true
            },
            {
                text: "Bloqueo Horizontal Lateral Facial",
                star: false,
                crossed: true
            },
            {
                text: "Bloqueo Facial Deluxe",
                star: false,
                crossed: true
            },
            {
                text: "★Bloqueo Facial★",
                star: true,
                crossed: true
            },
        ]
    },


    {
        id: "tachibana",
        name: "Kazuo/Masao Tachibana",

        normal: [
            "Disparo Triangular",
            "Pase Técnico",
            "Pase Fuerte",
            "Gemelos Tachibana",
            "Bloqueo en Catapulta",
            "Pase Del Mono",
            "Guardia del mono",
            "Huracán en el cielo",
            "Disparo del Mono Salvaje",
            "Intercepción Acrobática Coordinada",
            "Intercepción Ardilla Voladora",
            "Salto de la ardilla voladora",
            "Cabeceo de la ardilla voladora",
            "Tiro Mellizo",
            "Huracán en el cielo a baja altura",
            "Pared Catapulta",
            "Paso ZigZag a Alta Velocidad.",
            "Disparo Frontal en picada de la ardilla voladora",
            "Deslizamiento del Mono salvaje",
            "Entrada del Mono salvaje",
            "Avance Mellizo",
            "¡Envíanos ese pase!",
        ],

        special: [
            {
                text: "Disparo de Catapulta Melliza (Gemelos, Jito)",
                star: false,
                crossed: true
            },
            {
                text: "Noble Sacrificio",
                star: false,
                crossed: true
            },
            {
                text: "El resto se los encargamos",
                star: false,
                crossed: true
            },
            {
                text: "Huracan En El Cielo A 60%",
                star: false,
                crossed: true
            },
            {
                text: "Intercepción Huracan",
                star: false,
                crossed: true
            },
            {
                text: "★Catapulta Infernal Final★",
                star: true,
                crossed: true
            },
        ]
    },


    {
        id: "hiroshi-jito",
        name: "Hiroshi Jito",

        normal: [
            "¡Yo envío a mis rivales a volar!",
            "¡Esos pequeños trucos no van a funcionar!",
            "Combinación con Sano V1",
            "Combinación con Sano V2",
            "Bloqueo de Salto con Carga",
            "Intercepción Aguda",
            "Entrada Fuerte",
            "Launch Tackle",
            "Bloqueo de alto poder",
            "¡Mira de lo que estoy hecho!",
            "Bloqueo Inmortal",
            "Veloz Bloqueo Deslizante",
            "Avance Devastador",
            "Detención Temporal",
            "Mi cuerpo es Insensible al dolor.",
            "Potente Intercepción Insensible",
            "Frenado Rápido",
        ],

        special: [
            {
                text: "Entrada Combatiente",
                star: false,
                crossed: true
            },
            {
                text: "Regate Arrollador",
                star: false,
                crossed: true
            },
            {
                text: "Embestida Locomotora",
                star: false,
                crossed: true
            },
            {
                text: "Super Bloqueo Combatiente",
                star: false,
                crossed: true
            },
            {
                text: "Bloqueo Facial en Catapulta (Ishizaki)",
                star: false,
                crossed: true
            },
            {
                text: "★Poderosa Intercepción con salto★",
                star: true,
                crossed: true
            },
        ]
    },


    {
        id: "genzo",
        name: "Genzo Wakabayashi",

        normal: [
            "Straight Defence",
            "Jumping Straight Defence",
            "Bloqueo Desesperado con Gorra",
            "Desvío de últimos minutos",
            "Puñetazo Doble SSGK",
            "Shuto Defensivo SSGK",
            "¡Que me dé en algún sitio!, ¡Por favor!",
            "God Hand SGGK Catch",
            "Jumping SGGK Catch",
            "Perfect SGGK Catch",
            "SGGK Catch.",
            "Refuerzo para la revancha",
            "Despeje de cabeza",
            "Freno Inmediato",
            "Pase Largo SSGK",
        ],

        special: [
            {
                text: "Indomitable Shot Stopper",
                star: false,
                crossed: true
            },
            {
                text: "Perfect SGGK Catch",
                star: false,
                crossed: true
            },
            {
                text: "¡Nadie puede marcarme un gol desde afuera del área del penal!",
                star: false,
                crossed: true
            },
            {
                text: "Desafio del Dueño del Area",
                star: false,
                crossed: true
            },
            {
                text: "★SGGK Catch★",
                star: true,
                crossed: true
            },
            {
                text: "★Dar la vida por el arco★",
                star: true,
                crossed: true
            },
        ]
    },

    {
        id: "mitsuru",
        name: "Mitsuru Sano",

        normal: [
            "Disparo de Chilena",
            "Volea Acrobática Directa",
            "Entrada Veloz",
            "Disparo Bala",
            "Chilena Técnica",
            "Tiro de Raspón Frontal",
            "Regate del ratón",
            "Pase Agresivo",
            "Entrada Acrobática",
            "Combinación con Jito V1 (Jito)",
            "Combinación con Jito V2 (Jito)",
            "Combinación con Jito V3 (Jito)",
            "Regate Acrobático",
            "Pase Acrobático",
            "Intercepción Acrobática",
            "Veloz Pared Mersellesa",
            "Espléndida Chilena",
            "Aprendizaje de Futsal",
            "Ladrón de Movimientos",
        ],

        special: [
            {
                text: "ZigZag Dribble BacksStep",
                star: false,
                crossed: true
            },
            {
                text: "Nuevo Regate Acrobático",
                star: false,
                crossed: true
            },
            {
                text: "El Mejor Aprendiz",
                star: false,
                crossed: true
            },
            {
                text: "Duo Del Hirado Ataque/Defensa (Jito)",
                star: false,
                crossed: true
            },
            {
                text: "★Catapulta Combinación del Hirado (Jito)★",
                star: true,
                crossed: true
            },
        ]
    },

        {
        id: "makoto",
        name: "Makoto Soda",

        normal: [
            "Tiro de Navaja",
            "Pase de Navaja",
            "Entrada de Navaja",
            "Disparo de Navaja inversa",
            "Bloqueo de Navaja",
            "Slice Tackle",
            "Razor Dash",
            "Intercepción de Navaja Deslizante",
            "Entrada de Navaja de Doble Dilo",
            "Cruzado de Navaja",
            "Potente Entrada Mortífera",
        ],

        special: [
            {
                text: "Intercepción de Navaja en Chilena",
                star: false,
                crossed: true
            },
            {
                text: "Intercepción de Navaja Tenaz.",
                star: false,
                crossed: true
            },
            {
                text: "Conflicto Navaja",
                star: false,
                crossed: true
            },
            {
                text: "Afilada Entrada Cortante",
                star: false,
                crossed: true
            },
            {
                text: "Promesa de la final",
                star: false,
                crossed: true
            },
            {
                text: "Obstinado y Afilado Marcaje",
                star: false,
                crossed: true
            },
            {
                text: "★¡No puedes escapar de mi marcaje!★",
                star: true,
                crossed: true
            },
        ]
    },

            {
        id: "matsuyama",
        name: "Hikaru Matsuyama",

        normal: [
            "Intercepción del Águila",
            "Marca obstinada",
            "Spirited Valiant Defense",
            "Intercepción en reversa",
            "Pase Técnico Persistente",
            "Eagle Shot",
            "Wild Eagle Shot",
            "Ataque Avalancha",
            "Eagle Pass",
            "Bloqueo en equipo",
            "Pase del Águila en asalto",
            "Eagle Shot de lejana distancia",
            "Pase del Águila de salto",
            "Tiro del Águila y Tigre (Hyuga)",
            "Defensa Diligente",
            "Ataque Avalancha",
            "Flash Flood Tackle",
            "Matsuyama - Misugi Hotline (Misugi)",
        ],

        special: [
            {
                text: "Intercepción Deslizante del Águila Salvaje",
                star: false,
                crossed: true
            },
            {
                text: "Quick Turn Pass",
                star: false,
                crossed: true
            },
            {
                text: "Determinación del Capitán.",
                star: false,
                crossed: true
            },
            {
                text: "Raiju Eagle Shot",
                star: false,
                crossed: true
            },
            {
                text: "Gran Retención del Balón",
                star: false,
                crossed: true
            },
            {
                text: "★Eagle Shot★",
                star: true,
                crossed: true
            },
            {
                text: "★Tiro Mellizo del Águila y Tigre Final (Hyuga)★",
                star: true,
                crossed: true
            },
        ]
    },

                {
        id: "kishida",
        name: "Takeshi Kishida",

        normal: [
            "Intercepción determinada.",
            "Bloqueo del tiburón en picado",
            "Regate del Tiburón",
            "Intercepción del Tiburón",
            "Cuarteto de Otomo (Urabe)",
        ],

        special: [
            {
                text: "Entrada del Cuarteto de Otomo",
                star: false,
                crossed: true
            },
            {
                text: "★Entrada del Tiburón★",
                star: true,
                crossed: true
            },
        ]
    },

                    {
        id: "nitta",
        name: "Shun Nitta",

        normal: [
"Gale Falcón Step.",
"Pase del halcón.",
"Disparo del Halcón a alta velocidad.",
"Volea del halcón sin control en carrera.",
"Finta del halcón a alta velocidad.",
"Intensivo disparo del halcón.",
"High Speed Dribble",
"Volea Peregrina.",
"Tiro del halcón deslizante a alta velocidad.",
"Intercepción del Halcón.",
"Super-Low Flying Falcón.",
"Volea de alta velocidad del halcón en carrera.",
"Combinación ágil."
        ],

        special: [
            {
                text: "Volea Aérea del Halcón.",
                star: false
            },
            
                        {
                text: "Tiro doble combinado del mejor duo de delanteros de Japón.",
                star: false
            },

                        {
                text: "Volea Aérea del Halcón.",
                star: false
            },

            {
                text: "Ultimate Wakado-Ryu Falcon Kick.",
                star: true
            },

            
            {
                text: "Disparo super ajustado del halcón.",
                star: true
            },
        ]
    },

    {
    id: "misugi",
    name: "Jun Misugi",

    normal: [
            "Robo Oportuno",
            "Pasos del Aristócrata",
            "Furioso tiro con efecto",
            "Flip Feed",
            "Entrada Trucada",
            "Noble Intercepción",
            "Magnífico Regate",
            "Bloqueo en Chilena",
            "Tapped Diving Volley",
            "Vaselina con finta",
            "Trick Tackle",
            "Bloqueo con salto",
            "Entrada con trabajo en equipo",
            "Heel Lift.",
            "Regate Tanque Pesado.",
            "Entrada Tanque Pesado.",
            "Tigre manso y Tigre feroz (Lee).",
            "Power Shot.",
            "Tiro Tanque Pesado.",
            "Regate Feroz",
            "Pesado Remate Derecho",
            "Remate Tanque Volador",
            "Pase Tanque Pesado",
            "¡Es la estrella Koreana!",
            "Por la Gloria (Lee)",
            "Apoderado del Balón",
            "¡Un gol más!",
            "Potente Insistencia Feroz",
            "Pase aéreo con efecto.",
            "Duo de ensueño de Brasil (Santana).",
            "Regate rebote.",
            "Tiro con efecto en dos fases.",
            "The Wonder defense.",
            "Heel trick dribble.",
            "Tiro mellizo de los brasileños de ensueño (Santana)",
            "Chilena Voladora con efecto",
            "Chilena explosiva en tres fases.",
            "Pop-Up feed",
            "Intercepción Flash",
            "Cortina Aurora",
            "Duo de ensueño (Tsubasa)",
            "Pase de Tacón.",
            "Volea con doble salto",
            "Chilena en dos fases.",
            "Finta Aurora",
            "Detención Natural",
            "Frenado Rápido",
            "Entrada Estirada",
            "Intercepción Deslizada",
            "Estoy aquí para luchar",
            "Recuperación de Tacón",
            "Golpe en el aire doble",
            "Patada doble desviada",
            "Tienes miedo?",
            "Fiu Fiu Fiu",
            "Regate Con Disparo de Salto",
            "Resistencia de la naturaleza",
            "Blocaje y Frenado natural",
            "Tiro angulo ajustado",
            "Salvada Imprevista",
            "Cruzado Ideal",
            "Regresemos rápido al vestuario!",
            "Está Vez me toca a mi",
            "Pase Cortado",
            "Finta Pre-Impacto",
            "Potente Tiro Antibloqueo",
            "Intercepción de copa de árbol",
            "Estás Previsto",
            "Finta de Rabona Continúa",
            "Finta a alta velocidad",
            "Entrada en Potencia",
            "Solo me deje marcar...",
            "Ruleta Madrileña",
        ],

    special: [
            {
                text: "Defensa Técnica.\\`",
                star: false,
                crossed: true
            },
            {
                text: "💀Bloqueo Suicida💀",
                star: false,
                crossed: true
            },
            {
                text: "Elegantes pases técnicos.",
                star: false,
                crossed: true
            },
            {
                text: "Heroica Chilena.",
                star: false,
                crossed: true
            },
            {
                text: "3M (Matsuyama, Misaki)",
                star: false,
                crossed: true
            },
            {
                text: "★Esplendido disparo de Chilena.★",
                star: true,
                crossed: true
            },
            {
                text: "Super tiro Feroz.",
                star: false,
                crossed: true
            },
            {
                text: "Ofensiva Koreana (Lee)",
                star: false,
                crossed: true
            },
            {
                text: "★Tiro Mellizo Manso-Feroz (Lee)",
                star: true,
                crossed: true
            },
            {
                text: "Tiro Mellizo diablos rojos (Lee).",
                star: false,
                crossed: true
            },
            {
                text: "Cabezazo Diablo Rojo",
                star: false,
                crossed: true
            },
            {
                text: "Imponente Regate en Línea Recta",
                star: false,
                crossed: true
            },
            {
                text: "★Heavy Tank Canon",
                star: true,
                crossed: true
            },
            {
                text: "★Disparo Volador Milagroso★",
                star: true,
                crossed: true
            },
            {
                text: "Blocaje Madre Naturaleza",
                star: false,
                crossed: true
            },
            {
                text: "Blocaje Madrileño de Ruleta",
                star: false,
                crossed: true
            },
            {
                text: "¡Un adversario fuerte lo hace más divertido!",
                star: false,
                crossed: true
            },
            {
                text: "Tiro Mellizo Simultaneo",
                star: false,
                crossed: true
            },
            {
                text: "Rapida Reacción Natural",
                star: false,
                crossed: true
            },
            {
                text: "Busca de Venganza",
                star: false,
                crossed: true
            },
            {
                text: "Tiro Mellizo Antibarreras",
                star: false,
                crossed: true
            },
            {
                text: "Entrada de retroceso en dos fases.",
                star: false,
                crossed: true
            },
            {
                text: "★Full Metal Phantom (Santana)★",
                star: true,
                crossed: true
            },
            {
                text: "N.R.S",
                star: false,
                crossed: true
            },
            {
                text: "SantaNatureza",
                star: false,
                crossed: true
            },
            {
                text: "Gran Dragón (Xiao, Santana)",
                star: false,
                crossed: true
            },
            {
                text: "★Contraremate Natureza Zoid★",
                star: true,
                crossed: true
            },
            {
                text: "Contraremate Natureza",
                star: false,
                crossed: true
            },
            {
                text: "Tiro Eclipse.",
                star: false,
                crossed: true
            },
        ]
},

{
    id: "urabe",
    name: "Hanji Urabe",

    normal: [
        "Hot-Blooded Block",
        "Fearless Block",
        "Doble Defensa Obstinada (Ishizaki)",
        "Entrada afilada Deslizante.",
        "Intercepción apasionada.",
        "Sudden Boost Interception.",
        "Intercepción a máxima velocidad.",
        "Pase agresivo",
        "Pase Cruzado.",
        "Cuarteto de Otomo (Kishida)."
    ],

    special: [
        {
            text: "Tenacious Sliding Tackle.",
            star: false
        },

        {
            text: "Entrada del cuarteto de Otomo.",
            star: false
        },

        {
            text: "Pase al aguila (Nitta)",
            star: true
        }
    ]
},

{
    id: "aoi",
    name: "Shingo Aoi",

    normal: [
        "Erupción del monte Fuji.",
        "Regate Malabarista.",
        "Regate de ángulo recto tornado.",
        "Finta en ángulo recto.",
        "Finta en 80°",
        "Tiro Malabarista.",
        "Intercepción resorte.",
        "Volea deslizante.",
        "Entrada de cambio deslizante.",
        "Slash Interception.",
        "DropKick Pass.",
        "Fast-Turn Tackle.",
        "Pase largo triangular (Tsubasa).",
        "Bloqueo Facial 2.",
        "Intercepción Bob and Weave.",
        "Rovesciata.",
        "Disparo Nutmeg.",
        "Entrada Bob and Weave.",
        "Presión de fuego."
    ],

    special: [
        {
            text: "Finta tornado en ángulo recto con disparo.",
            star: false
        },

        {
            text: "Paso uno, dos disparo.",
            star: false
        },

        {
            text: "Rovesciata Continua",
            star: true
        },

        {
            text: "Fintas consecutivas de ángulo recto.",
            star: false
        }
    ]
},

{
    id: "rusciano",
    name: "Leonardo Rusciano",

    normal: [
        "Disparo de aceleración.",
        "Disparo de rodillas volador.",
        "Elevación de la corona.",
        "Entrada de máximo poder."
    ],

    special: [
        {
            text: "Disparo Final",
            star: true
        },

        {
            text: "Golpe de escudo",
            star: false
        },

        {
            text: "Regate Predador.",
            star: false
        }
    ]
},

{
    id: "hernandez",
    name: "Gino Hernandez",

    normal: [
        "Blocaje perfecto.",
        "Atajada centrada.",
        "Iron Right Hand.",
        "Diving Knuckle Defense",
        "Mano derecha de oro",
        "Milagroso bloqueo",
        "Golpeó divino perfecto.",
        "Blocaje en picada perfecta."
    ],

    special: [
        {
            text: "Tenacidad del portero perfecto.",
            star: false
        },

        {
            text: "Defensa absoluta del portero perfecto.",
            star: false
        },

        {
            text: "Cantenaccio Guardian Catch.",
            star: false
        },

        {
            text: "Mano de oro invicta.",
            star: false
        },

        {
            text: "Portero Perfecto",
            star: true
        }
    ]
},

{
    id: "galvan",
    name: "Galvan",

    normal: [
        "Power Tackle",
        "Full-Power Block",
        "Intercepción de poder máximo.",
        "Galván Rush Tackle.",
        "Paredes argentinas (Díaz, Pascal)",
        "Despeje de poder.",
        "Regate superpotente.",
        "Pase fuerte."
    ],

    special: [
        {
            text: "Entrada Estampida.",
            star: false
        },

        {
            text: "Intercepción rápida Galván",
            star: false
        },

        {
            text: "Galvan Canon EX",
            star: false
        }
    ]
},

{
    id: "pascal",
    name: "Alan Pascal",

    normal: [
        "Slide Step Dribble.",
        "Slide Step Shot.",
        "Crab Pincer Interception.",
        "Invisible Volley Shot.",
        "Entrada del duo argentino (Díaz).",
        "Tiro Mellizo Argentino (Díaz).",
        "Entrada Artística.",
        "Disparo Preciso."
    ],

    special: [
        {
            text: "Doble Volea argentina (Díaz)",
            star: false
        },

        {
            text: "Argentinian combination Shot.",
            star: false
        },

        {
            text: "Right Angle One Two.",
            star: false
        },

        {
            text: "Trio de argentinaDíaz) (Díaz, Galván)",
            star: false
        },

        {
            text: "Tiro Mellizo argentino",
            star: true
        }
    ]
},

{
    id: "pierre",
    name: "Elle Sid Pierre",

    normal: [
        "Ball Keeping Jump",
        "Regate Artístico.",
        "Pase deslizante.",
        "Intercepción Magnífica",
        "Entrada Artística.",
        "Entrada Mariposa.",
        "Super Reflex Block.",
        "Chilena Artística.",
        "Pase artístico.",
        "Regate Artístico V2.",
        "Disparo deslizante V2.",
        "Super disparo deslizante.",
        "Jugada rápida y elegante.",
        "Volea deslizante en carrera."
    ],

    special: [
        {
            text: "Harmonius Slider",
            star: false
        },

        {
            text: "Feint Trap Volley.",
            star: false
        },

        {
            text: "Eiffel Attack Shot",
            star: true
        },

        {
            text: "Cañonazo Deslizante (Napoleón).",
            star: false
        },

        {
            text: "Field Of Dreams (Napoleón).",
            star: false
        },

        {
            text: "Chilena Mellizas Eiffel (Napoleón).",
            star: false
        },

        {
            text: "Gloria del Fútbol champagne (Napoleón).",
            star: false
        },

        {
            text: "Gran creación de juego",
            star: true
        }
    ]
},

{
    id: "napoleon",
    name: "Louis Napoleón",

    normal: [
        "Disparo de Cañón.",
        "Riser Canon.",
        "Intercepción Balística.",
        "Volea Cañonera.",
        "Burst Canon.",
        "High-Power canon shot.",
        "Ataque Eiffel (Pierre).",
        "Duo Improvisado (Misaki.)",
        "Entrada Cañón.",
        "Pase Cañón.",
        "Bloqueo cañon.",
        "Cañón droit",
        "Veloz pared marsellesa.",
        "Penetración Forzada.",
        "Volea con salto potente."
    ],

    special: [
        {
            text: "Field Of Dreams (Pierre).",
            star: false
        },

        {
            text: "Chilena Melliza Eiffel (Pierre).",
            star: false
        },

        {
            text: "Cañonazo Deslizante (Pierre).",
            star: false
        },

        {
            text: "Gloria del Fútbol Champagne (Pierre).",
            star: false
        },

        {
            text: "Tri-colour Attack combination shot (Misaki, Pierre).",
            star: false
        },

        {
            text: "Full Burst Canon.",
            star: false
        },

        {
            text: "Volea Cañonera a un toque.",
            star: false
        },

        {
            text: "Cabezazo cielo azul.",
            star: false
        },

        {
            text: "¡Cañonazo del as de Francia, Louis Napoleón!",
            star: true
        }
    ]
}, 

{
    id: "muller",
    name: "Deuter Muller",

    normal: [
        "Blocaje Molino.",
        "Giant's Fist.",
        "Dual Catch.",
        "Steel Left Hand.",
        "God Hand Catch.",
        "Salvada inquebrantable.",
        "¡Que me dé en algún sitio!",
        "Blocaje quemarropa.",
        "Frenado deslizantes."
    ],

    special: [
        {
            text: "La leyenda del guardameta fantasma",
            star: true
        },

        {
            text: "Impregnable germanic Spirit.",
            star: false
        },

        {
            text: "Milagrosa salvada a una mano.",
            star: false
        },

        {
            text: "Sweeping Punch",
            star: false
        }
    ]
},

{
    id: "diaz",
    name: "Juan Diaz",

    normal: [
        "Regate acrobático",
        "Snowboard Dribble.",
        "Drive Shot.",
        "Genius Dribble Attack.",
        "Trick-Step One-Two",
        "Acrobatic Heel Shot.",
        "Intercepción acrobática.",
        "Rising Header.",
        "Acrobático Bloqueo.",
        "Volea de rebote.",
        "Triple Gimnastic Shot.",
        "Movimientos acrobáticos.",
        "Blast Tackle."
    ],

    special: [
        {
            text: "Mano de Dios.",
            star: false
        },

        {
            text: "Tiro Regate larga distancia.",
            star: false
        },

        {
            text: "Tiro acrobático",
            star: true
        },

        {
            text: "Ball Traping Forward Rool.",
            star: false
        }
    ]
},

{
    id: "schmidt",
    name: "Kevin/Eric Schmidt",

    normal: [
        "Defensa Sándwich.",
        "Intercepción Cerrada.",
        "Marca Cerrada.",
        "Bloqueo de Aguja.",
        "Pase Tándem.",
        "Persecución serpiente."
    ],

    special: [
        {
            text: "Defenss de Línea cruzada",
            star: true
        },

        {
            text: "Intercepción doble Marcaje.",
            star: false
        }
    ]
},

{
    id: "kaltz",
    name: "Herman Kaltz",

    normal: [
        "Intercepción Artística.",
        "Tiro del Erizo.",
        "Defensa del Erizo.",
        "Pase vaselina.",
        "Entrada Flash.",
        "Intercepción Kaltz.",
        "Regate del Erizo.",
        "Intercepción del Búho.",
        "Bloqueo a baja altura.",
        "Artero pase del obrero."
    ],

    special: [
        {
            text: "Defensa Scramble.",
            star: false
        },

        {
            text: "Pase de control del balón del Erizo",
            star: false
        },

        {
            text: "Entrada del espíritu Germano",
            star: true
        }
    ]
},

{
    id: "heine",
    name: "Cornelius Heine",

    normal: [
        "Disparo de Hadas.",
        "Volea Aérea.",
        "Salto de Hadas.",
        "Truco matador.",
        "Paso de las hadas.",
        "Robo habil."
    ],

    special: [
        {
            text: "Disparo Celestial",
            star: true
        },

        {
            text: "Duo de oro alemán (Schneider).",
            star: false
        },

        {
            text: "Paso de fantasía.",
            star: false
        }
    ]
},

{
    id: "schester",
    name: "Franz Schester",

    normal: [
        "Magnífico regate aéreo.",
        "Combinación Germánica.",
        "Grand Jumping Pass.",
        "Quick Step.",
        "Killer Pass.",
        "Intercepción Magnífica.",
        "Hard Check Interception.",
        "Shot Through Defence.",
        "Dupla del Bremen (Margus).",
        "Regate Zigzag elegante.",
        "Gyro Shot.",
        "Intercepción Elegante con salto.",
        "Nimble Pass",
        "Straight Defense.",
        "German Hotline (Kaltz)."
    ],

    special: [
        {
            text: "Parrael Dash One-Two.",
            star: false
        },

        {
            text: "Gap-Exploiting Dribble.",
            star: false
        },

        {
            text: "Pase técnico con retraso",
            star: true
        }
    ]
},

{
    id: "margus",
    name: "Manfred Margus",

    normal: [
        "Mighty Shot.",
        "Cabezazo aéreo con salto.",
        "Strong Shot",
        "Warhead Header.",
        "Trabajo en equipo (Schester)",
        "Cabeceó en combinación del Bremen (Schester)",
        "Cabezazo en picado técnico.",
        "Spearhead.",
        "Regate Germánico.",
        "Pases encadenados Germánicos (Cualquier alemán)"
    ],

    special: [
        {
            text: "Volea de combinación germánica (Schneider)",
            star: false
        },

        {
            text: "Indomable Espíritu Germanico.",
            star: true
        },

        {
            text: "Pared múltiple cabeza",
            star: false
        }
    ]
},

{
    id: "goethe",
    name: "Mario Goethe",

    normal: [
        "Pase con giro.",
        "Disparo perforante.",
        "Fintas de paso rápido.",
        "Pinpoint Tackle.",
        "Giro rápido."
    ],

    special: [
        {
            text: "Tiro con giro y paso",
            star: true
        },

        {
            text: "Pared técnica germánica (Cualquier alemán)",
            star: false
        }
    ]
},

{
    id: "schneider",
    name: "Karl Heinz Schneider",

    normal: [
        "Bloqueo Deslizante.",
        "Fire Pass",
        "Fire Shot",
        "Fire Diving Header",
        "Kaiser Dribble",
        "Flaming Interception",
        "Neo Fire Shot.",
        "Double Fire.",
        "Fire Volley.",
        "Flaming Interception.",
        "Supreme Fire shot.",
        "Volea aérea del Kaiser.",
        "Winning Fire Shot.",
        "Fire Drive Twin Shot (Tsubasa).",
        "Finta de fuego.",
        "Chiping Fire (Kaltz)",
        "Combinación Germánica.",
        "Pisotón Germánico.",
        "Swift Passing.",
        "One-Two Header (Teigerbran)."
    ],

    special: [
        {
            text: "I.W.B.P.W",
            star: false
        },

        {
            text: "Tiro Mellizo de volea a tope.",
            star: false
        },

        {
            text: "Jugada a tres bandas (Teigerbran, Kaltz)",
            star: false
        },

        {
            text: "Straight-Trough Power Fire.",
            star: false
        },

        {
            text: "Acorazado al ataque.",
            star: false
        },

        {
            text: "Duo de oro alemán (Heine)",
            star: false
        },

        {
            text: "Fire Shot",
            star: true
        },

        {
            text: "Munich CrossFire (Levin).",
            star: false
        },

        {
            text: "Superspeed Kickback Fire Shot (Kartz, Teigerbran)",
            star: true
        },

        {
            text: "Dragon's Roar",
            star: true
        }
    ]
},

{
    id: "espadas",
    name: "Ricardo Espadas",

    normal: [
        "⚽ MODO PORTERO",
        "Miracle Catch",
        "Cóndor Catch",
        "High Jump Catch",
        "Super reflex Catch",
        "Double-Handed Punch",
        "Cóndor Punch",
        "Boost Catch",

        "⚽ MODO DELANTERO",
        "Cóndor Shot",
        "Overlaping Dribble",
        "Intercepción del Cóndor",
        "High-Jumping Cóndor Shot",
        "Condor Strike",
        "Pase del cóndor."
    ],

    special: [

        {
            text: "Fly High Cóndor Save (MODO PORTERO)",
            star: false
        },

        {
            text: "Intuición del portero milagroso (MODO PORTERO)",
            star: true
        },


        {
            text: "Feint Cóndor Header ( MODO DELANTERO)",
            star: false
        },

        {
            text: "Trick Shot (MODO DELANTERO)",
            star: true
        },

        {
            text: "Super Cóndor Shot (MODO DELANTERO).",
            star: false
        }
    ]
},

{
    id: "victorino",
    name: "Ramon Victorino",

    normal: [
        "Volea técnica.",
        "Regate de la pantera.",
        "Chilena de la pantera.",
        "Tiro de la pantera.",
        "Cabezazo en picada en carrera.",
        "Paso Supersónico.",
        "Combinación en carrera",
        "Finta de la pantera.",
        "Volea de la pantera.",
        "Tornado Pantera.",
        "Chilena a alta velocidad.",
        "Duo de oro Uruguayo (Victorino)."
    ],

    special: [
        {
            text: "Duo Imbatible (Hino)",
            star: false
        },

        {
            text: "Cabezazo en picado de la pantera salvaje",
            star: true
        },

        {
            text: "Panter Spurt Shot.",
            star: false
        }
    ]
},

{
    id: "robson",
    name: "Robson",

    normal: [
        "Bloqueo Ingles.",
        "Intercepción Británica.",
        "Entrada Británica.",
        "Entrada Poderosa.",
        "Bloqueo Perfecto.",
        "Pase Británico."
    ],

    special: [
        {
            text: "Pase Agresivo del León Británico.",
            star: true
        },

        {
            text: "Dinamico Bloqueo de Volea.",
            star: false
        }
    ]
},

{
    id: "leo",
    name: "Lucciano Leo",

    normal: [
        "Duo de oro Brasileño (Santana).",
        "Tiro Confrontativo.",
        "Pared brasileña (Pepe).",
        "Duo de plata de Brasil (Pepe)",
        "Regate omitido.",
        "Intercepción Noble.",
        "Pase asesino.",
        "Pase a alta velocidad.",
        "Super jugada brasileña."
    ],

    special: [
        {
            text: "Tiro post finta",
            star: true
        },

        {
            text: "Giro de Santana con pase.",
            star: false
        }
    ]
},

{
    id: "pepe",
    name: "Pepe",

    normal: [
        "Pase Fino.",
        "Cabeceó de ángulo alto.",
        "Duo de oro del Sao Paulo (Tsubasa)",
        "Dupla de plata de Brasil (Leo)",
        "Disparo Pop-up en carrera.",
        "Finta energética.",
        "Cabezazo en picado a máxima potencia.",
        "Cabezazo a sangre caliente.",
        "Hermoso cabezazo en picada."
    ],

    special: [
        {
            text: "Cabezazo gladiador.",
            star: true
        },

        {
            text: "Duro espíritu Sudamericano.",
            star: false
        },

        {
            text: "Disparo Salvaje.",
            star: false
        }
    ]
},

{
    id: "levin",
    name: "Stefan Levin",

    normal: [
        "Truco Aurora.",
        "Pasos Aurora.",
        "Cortina Aurora.",
        "Intercepción Aurora.",
        "Levin Shot V1.",
        "Feroz Levin Shot.",
        "Twin Burst Levin Shot.",
        "Levin Rush.",
        "Munich Combination (Schneider).",
        "Pase Levin.",
        "Pase Gatillo.",
        "Cuatro Caballeros (Brolin, Federiks, Larson).",
        "Disparo Preciso.",
        "Disparo afilado de máxima velocidad."
    ],

    special: [
        {
            text: "Destructive Impulse.",
            star: false
        },

        {
            text: "Levin Shot",
            star: true
        },

        {
            text: "Munich Cross Fire.",
            star: false
        },

        {
            text: "Levin OverHead Nick.",
            star: false
        },

        {
            text: "Levin Shot de giro Rápido.",
            star: false
        },

        {
            text: "Tiro de Levin Aéreo.",
            star: false
        },

        {
            text: "Cuatro Caballeros 2.0 (Federiks, Larson, Robson)",
            star: true
        }
    ]
},

{
    id: "santana",
    name: "Carlos Santana",

    normal: [
        "Nuevo futbol brasileño.",
        "Intercepción en picada.",
        "Intercepción aérea Cyborg.",
        "Tiro del águila dorada.",
        "Rolling Arrow Overhead Kick.",
        "Tornado Arrow Skywing Shot.",
        "Duo de ensueño de Brasil",
        "Combinación cruzada de la canarinha (Natureza)",
        "Disparo antigua Brasil (Alberto).",
        "Tiro de Sagitario."
    ],

    special: [
        {
            text: "N.R.S",
            star: false
        },

        {
            text: "Regate Voltereta mortal.",
            star: false
        },

        {
            text: "SantaNatureza",
            star: false
        },

        {
            text: "Rising Arrow Shot.",
            star: false
        },

        {
            text: "Full Metal Phantom",
            star: true
        },

        {
            text: "Tornado arrow skywing shot",
            star: true
        },

        {
            text: "Super speed combination (Pepe, Leo)",
            star: false
        },

        {
            text: "Tiro Combinado de las estrellas de Brasil (Salinas, Natureza).",
            star: true
        }
    ]
},

{
    id: "natureza",
    name: "Natureza",

    normal: [
        "Pase aéreo con efecto.",
        "Duo de ensueño de Brasil (Santana).",
        "Regate rebote.",
        "Tiro con efecto en dos fases.",
        "The Wonder defense.",
        "Heel trick dribble.",
        "Tiro mellizo de los brasileños de ensueño (Santana)",
        "Chilena Voladora con efecto",
        "Chilena explosiva en tres fases.",
        "Pop-Up feed",
        "Intercepción Flash",
        "Cortina Aurora",
        "Duo de ensueño (Tsubasa)",
        "Pase de Tacón.",
        "Volea con doble salto",
        "Chilena en dos fases."
    ],

    special: [
        {
            text: "Disparo Volador Milagroso",
            star: true
        },

        {
            text: "Entrada de retroceso en dos fases.",
            star: false
        },

        {
            text: "Full Metal Phantom (Santana)",
            star: true
        },

        {
            text: "N.R.S",
            star: false
        },

        {
            text: "SantaNatureza",
            star: false
        },

        {
            text: "Gran Dragón (Xiao, Santana)",
            star: false
        },

        {
            text: "Contraremate Natureza",
            star: true
        },

        {
            text: "Tiro Eclipse.",
            star: false
        }
    ]
},

{
    id: "xiao",
    name: "Xiao Junguang",

    normal: [
        "Aspirante a Dragón.",
        "Disparo de Volea Aerea",
        "Strong Tackle",
        "Superspeed KickBack Canon",
        "Step Swing Feed",
        "KickBack Loose Ball Shot",
        "Jumping-Turn Intercept.",
        "Tiro Dragón Asiático."
    ],

    special: [
        {
            text: "Dragon's Roar (Levin y Schneider)",
            star: true
        },

        {
            text: "Swing Passing (Levin y Schneider)",
            star: false
        },

        {
            text: "Gran Dragón (Natureza, Santana)",
            star: true
        },

        {
            text: "Contra remate relámpago.",
            star: false
        },

        {
            text: "Contraremate",
            star: true
        },

        {
            text: "Contraremate Surca cielos.",
            star: false
        }
    ]
},

{
    id: "cruyfford",
    name: "Brian Cruyfford",

    normal: [
        "Intercepción de reacción rápida.",
        "Volea de espiral.",
        "Disparo de ruptura.",
        "Volea Aerea de baja altura en espiral.",
        "Combinación Instantánea.",
        "Elevación Espiral.",
        "Gallant Step.",
        "Disparo Ilusorio.",
        "Chilena melliza de Cruyfford's (Stijn)",
        "Fake Move shot",
        "Feint Heel Volley",
        "Futbol total.",
        "Nuevo tiro de ruptura."
    ],

    special: [
        {
            text: "Proven Ace.",
            star: false
        },

        {
            text: "Volea en dos fases",
            star: true
        },

        {
            text: "Feint Hell Volley.",
            star: false
        },

        {
            text: "Cruyfford Turn and Windmill Shot.",
            star: false
        },

        {
            text: "Land of Blooming Flowers dash (Stijn)",
            star: false
        },

        {
            text: "Super Tiro de Ruptura.",
            star: false
        },

        {
            text: "Chilena melliza de Molino (Stijn)",
            star: true
        }
    ]
},

{
    id: "bunaak",
    name: "Singprasert Bunnaak",

    normal: [
        "Entrada Muay Thai.",
        "Bloqueo Muay Thai.",
        "Regate Muay Thai.",
        "Disparo Muay Thai.",
        "Entrada Rompedora."
    ],

    special: [
        {
            text: "Paso Khao Trong.",
            star: false
        },

        {
            text: "Impacto Tailandés.",
            star: false
        },

                {
            text: "Intercepción Violenta.",
            star: false
        },

        {
            text: "Entrada Asesina.",
            star: true
        }
    ]
},

{
    id: "gentile",
    name: "Salvatore Gentile",

    normal: [
        "Entrada Persecutoria.",
        "Supernova.",
        "Nuevo Bloqueo estelar.",
        "Regate Dandy.",
        "Intercepción Proactiva.",
        "Intercepción Cantenaccio.",
        "Entrada de ángulo recto.",
        "Intercepción Aguda.",
        "Bloqueo Dandy.",
        "Intercepción Dandy.",
        "Bloqueo a bola cerrada.",
        "Intercepción arremetida."
    ],

    special: [
        {
            text: "Entrada francotirador.",
            star: false
        },

        {
            text: "Bloqueo Duelista",
            star: true
        },

        {
            text: "Intercepción de carga cantenaccio.",
            star: false
        },

        {
            text: "Defensa Cantenaccio (Jugador que haya jugado en la Juventus)",
            star: false
        }
    ]
},

{
    id: "blake",
    name: "Blake Martin",

    normal: [
        "Blake Shot.",
        "Chilena de Blake.",
        "Blake Dribble.",
        "Megaton Dribble.",
        "Entrada de Blake."
    ],

    special: [
        {
            text: "Super Blake Shot.",
            star: true
        },

        {
            text: "Justice Blake.",
            star: false
        },

        {
            text: "Nuevo Blake Shot.",
            star: false
        }
    ]
},

{
    id: "senghor",
    name: "Ismail Senghor",

    normal: [
        "Knuckle Shot.",
        "Regate Matador.",
        "Tailwind Pass.",
        "Pase del Cordero."
    ],

    special: [
        {
            text: "Arc Bridge Shot",
            star: true
        },

        {
            text: "Senghor Dance.",
            star: false
        },

        {
            text: "Control renacido.",
            star: false
        }
    ]
},

{
    id: "akai",
    name: "Tomeya Akai",

    normal: [
        "Intercepción Agresiva.",
        "Entrada Peligrosa.",
        "Pase Fuerte.",
        "Bloqueo Soldado.",
        "Intercepción Persecutoria.",
        "Intercepción de entrada corporal.",
        "Agresiva defensa en ángulo recto."
    ],

    special: [
        {
            text: "Desesperado Frenado de tiro.",
            star: true
        },

        {
            text: "¡Nadie me gana en el Marcaje Hombre a Hombre!",
            star: false
        },

        {
            text: "Intercepción Duo Semáforo (Shingo Aoi.)",
            star: false
        },

        {
            text: "Defensa Duo Semáforo (Shingo Aoi.)",
            star: false
        },

        {
            text: "Agresivo frenado de disparos consecutivos",
            star: true
        }
    ]
},

{
    id: "igawa",
    name: "Gakuto Igawa",

    normal: [
        "Entrada Bala.",
        "Intercepción Bala.",
        "Bloqueo Bala.",
        "Intercepción de Pecho.",
        "Bloqueo de rotura.",
        "Regate Rápido.",
        "Bloqueo silencioso.",
        "Bloqueo sencillo."
    ],

    special: [
        {
            text: "Bloqueo de cabeza de salto alto.",
            star: true
        },

        {
            text: "Cabezazo victorioso.",
            star: true
        },

        {
            text: "🧤 Cobertura de posición rápida 🧤",
            star: false
        }
    ]
},

{
    id: "owairan",
    name: "Mark Owairan",

    normal: [
        "Volea Rodante.",
        "Bloqueo Cruzado.",
        "Regate Rodante.",
        "Ataque de arenas ardientes.",
        "Intercepción tormenta de arena.",
        "Disparo tormenta de arena.",
        "Tiro Con efecto.",
        "Intercepción Rápida.",
        "Entrada Cruzada.",
        "Pase arenoso.",
        "Disparo con efecto tormenta de arena.",
        "Regate espejismo.",
        "Pase príncipe.",
        "Defensa de arena.",
        "Disparo de tormenta de arena del genio (Vulcan)."
    ],

    special: [
        {
            text: "Defensa de presión arenosa",
            star: true
        },

        {
            text: "Pase desértico.",
            star: false
        },

        {
            text: "Bloqueo Aéreo.",
            star: false
        }
    ]
},

{
    id: "soga",
    name: "Yuji Soga",

    normal: [
        "Intercepción Potente.",
        "Entrada de agarre.",
        "Cabezazo en medio de dos.",
        "Duelo aéreo heroico.",
        "Entrada Heróica.",
        "Intercepción Ascendente."
    ],

    special: [
        {
            text: "Bloqueo de cabeza bombardero",
            star: true
        },

        {
            text: "Intercepción Heróica.",
            star: false
        }
    ]
},

{
    id: "radunga",
    name: "Radunga",

    normal: [
        "Entrada duo brasileño (Alberto).",
        "Rápida Intercepción cubierta.",
        "Intercepción de Salto de contacto.",
        "Duo estudiante y alumno del Sao Pablo (Tsubasa).",
        "Entrada del guerrero feroz.",
        "Pase Brasileño."
    ],

    special: [
        {
            text: "Determinado Bloqueo Facial",
            star: true
        },

        {
            text: "¡No te atrevas a perder esto!",
            star: false
        }
    ]
},

{
    id: "teigerbran",
    name: "Schweil Teigerbran",

    normal: [
        "Raiju Shot.",
        "Raiju Pass.",
        "Intercepción Ave Mitica.",
        "Bloqueo de Ave Espeluznante.",
        "Formación Schwarz-Gelb (Cualquiera del Dortmund).",
        "Regate Burst",
        "Pases Germánicos de cabeza (Schneider)",
        "Bloqueo superpotente.",
        "Bloqueo en Conjunto (Kaltz)."
    ],

    special: [
        {
            text: "¡NADIE PISA MI JARDIN!",
            star: true
        },

        {
            text: "Raiju Shot V2.",
            star: false
        },

        {
            text: "Raiju Falcón Shot (Nitta).",
            star: false
        },

        {
            text: "Bloqueo Desesperado.",
            star: false
        },

        {
            text: "SuperSpeed Kickback Shot (Schneider, Kaltz)",
            star: false
        },

        {
            text: "Volea Melliza a Tope.",
            star: false
        }
    ]
},

{
    id: "vulcan",
    name: "Vulcan",

    normal: [
        "Vulcan canon a máximo poder.",
        "Bloqueo del genio.",
        "Cabezazo del genio.",
        "¡Tragate está!",
        "Pase del genio.",
        "Tiro tormenta de arena del genio (Owairan)",
        "Entrada de Vulcan.",
        "Disparo de Zurda del genio."
    ],

    special: [
        {
            text: "¡Disparo del genio de la lámpara! ¡¡Vulcan!!",
            star: false
        },

        {
            text: "¡Insignificantes Ante el genio!",
            star: false
        },

        {
            text: "Fuerza Imparable del Genio",
            star: true
        },

        {
            text: "Disparo del principe y su genio de la lámpara (Owairan)",
            star: true
        }
    ]
},

{
    id: "brolin",
    name: "Brolin",

    normal: [
        "Intercepción Muscular.",
        "Bloqueo Muscular.",
        "Entrada Ascendente.",
        "Bloqueo Marcaje cerrado.",
        "Regate a máximo poder.",
        "Cuatro Caballeros (Levin, Federiks, Larson).",
        "Entrada Potente.",
        "Bloqueo en barrida ascendente.",
        "Despeje ascendente."
    ],

    special: [
        {
            text: "Bazuca Ascendente",
            star: true
        },

        {
            text: "Pase Bazuca ascendente.",
            star: false
        },

        {
            text: "Cuatro Caballeros 2.0 (Federiks, Levin, Larson).",
            star: false
        },

        {
            text: "Bloqueo Cabezazo Ascendente.",
            star: false
        },

        {
            text: "Marcaje Vikingo.",
            star: false
        }
    ]
},

{
    id: "salinas",
    name: "Salinas",

    normal: [
        "Atajada a una mano.",
        "Reflejos del Genio.",
        "Atajada perfecta con salto.",
        "Full Swing Punch.",
        "Perfect Jump Save.",
        "Salvada Guardian."
    ],

    special: [
        {
            text: "Super reflejos del genio.",
            star: false
        },

        {
            text: "Cancerbero de la seleção",
            star: true
        }
    ]
},

{
    id: "haas",
    name: "Haas",

    normal: [
        "Duo Notorio (Algún mc agresivo/Provocador)",
        "Heel Hamer Shot",
        "Regate con finta.",
        "Entrada de pierna larga",
        "Volea Técnica.",
        "Intimidante entrada.",
        "Súper Salto agobiante."
    ],

    special: [
        {
            text: "Volea de salto con finta",
            star: true
        },

        {
            text: "Objetivo Fijado.",
            star: false
        },

        {
            text: "💀Choque Violento💀",
            star: false
        },

        {
            text: "¡Lindo Pase!",
            star: false
        }
    ]
},

{
    id: "ochado",
    name: "J.J. Ochado",

    normal: [
        "Regate Súper Técnico.",
        "KnuckleBall Shot.",
        "Láser Feed",
        "Entrada Gambler's",
        "Pared Shuffle.",
        "Pase PintPoint.",
        "Calentamiento Técnico.",
        "Bloqueo Nigeriano."
    ],

    special: [
        {
            text: "Afilado Tiro deslizante",
            star: true
        },

        {
            text: "Tiro peleado (Bobang).",
            star: false
        }
    ]
},

{
    id: "bobang",
    name: "Bobang",

    normal: [
        "Cabezazo salto alto de Bobang.",
        "Duo de oro del Albense (Shingo)",
        "Volea de piernas largas.",
        "Bloqueo de rebote.",
        "Motivación Nigeriana."
    ],

    special: [
        {
            text: "Tiro Peleado (Ochado).",
            star: false
        },

        {
            text: "Volea voladora de Bobang",
            star: true
        },

        {
            text: "Bloqueo Estocada.",
            star: false
        }
    ]
},

{
    id: "lee",
    name: "Lee Yong-Un",

    normal: [
        "Chilena a Baja altura.",
        "Disparo de colmillo técnico.",
        "Tigre manso y Tigre feroz (Cha Icheon)",
        "Entrada Fuerte.",
        "Intercepción de cambio.",
        "Regate Técnico."
    ],

    special: [
        {
            text: "¡Está es mi oportunidad!",
            star: true
        },

        {
            text: "Tiro Mellizo diablos rojos (Cha Icheon).",
            star: false
        },

        {
            text: "Supertiro manso.",
            star: false
        },

        {
            text: "Tiro Mellizo Manso-Feroz (Chá)",
            star: true
        }
    ]
},

{
    id: "cha",
    name: "Cha Icheon",

    normal: [
        "Regate Tanque Pesado.",
        "Entrada Tanque Pesado.",
        "Tigre manso y Tigre feroz (Lee).",
        "Power Shot.",
        "Tiro Tanque Pesado."
    ],

    special: [
        {
            text: "Super tiro Feroz.",
            star: false
        },

        {
            text: "Tiro Mellizo Manso-Feroz (Lee)",
            star: true
        },

        {
            text: "Tiro Mellizo diablos rojos (Lee).",
            star: false
        },

        {
            text: "Heavy Tank Canon",
            star: true
        }
    ]
},

{
    id: "thoram",
    name: "Thoram",

    normal: [
        "Entrada anuladora.",
        "Intercepción Pared alta.",
        "Entrada pared impenetrable.",
        "Pase Veterano."
    ],

    special: [
        {
            text: "Bloqueo archienemigo de cracks",
            star: true
        },

        {
            text: "Intercepción Matacracks.",
            star: false
        },

        {
            text: "Asumo la responsabilidad... Voy a frenarte.",
            star: false
        }
    ]
},

{
    id: "zangiev",
    name: "Zangiev",

    normal: [
        "Entrada Ciclón.",
        "Regate Poderoso.",
        "Ataque Ciclón.",
        "Disparo Arrollador.",
        "Triángulo Potente."
    ],

    special: [
        {
            text: "Disparo Ciclón",
            star: true
        },

        {
            text: "Arrollador Fútbol",
            star: false
        }
    ]
},

{
    id: "fei",
    name: "Fei Xiang",

    normal: [
        "Cabezazo arcoiris.",
        "Entrada Potente.",
        "Disparo potente.",
        "Cabezazo de salto.",
        "Estudio Infiltrado."
    ],

    special: [
        {
            text: "Cabezazo salto alto del Ave Misteriosa",
            star: false
        },

        {
            text: "Avian Attack.",
            star: false
        },

        {
            text: "¡Yo soy el Ave Mitica de china!",
            star: true
        }
    ]
},

{
    id: "stijn",
    name: "Stijn Cruyfford",

    normal: [
        "Disparo Mellizo Molino (Brian).",
        "Paso Galante.",
        "Entrada dinámica deslizante.",
        "Tiro de Ruptura.",
        "Giro Sorpresivo.",
        "Intercepción Super reactiva."
    ],

    special: [
        {
            text: "Chilena Melliza Molino (Brian).",
            star: false
        },

        {
            text: "Land Of Blooming Flowers Dash (Brian).",
            star: false
        },

        {
            text: "Giro de Cruyff y Tiro Molino",
            star: true
        }
    ]
},

{
    id: "doleman",
    name: "Hans Doleman",

    normal: [
        "Súper atajada.",
        "Puñetazo a dos manos.",
        "Intimidante Presencia.",
        "¡Bloquealo!",
        "¡No hay remate que no pueda parar!"
    ],

    special: [
        {
            text: "¡Que me dé en algún sitio!",
            star: true
        },

        {
            text: "Agresivo Blocaje en picado.",
            star: false
        }
    ]
},

{
    id: "davi",
    name: "Davi",

    normal: [
        "Buster Feed.",
        "Entrada cazadora.",
        "Regate Lineal.",
        "Paso Supersónico.",
        "Intercepción a alta velocidad.",
        "Cruzado perfecto.",
        "Disparo Bala.",
        "Carta Blanquinegro (Jugador de la Juve)."
    ],

    special: [
        {
            text: "Sweeping intercept.",
            star: false
        },

        {
            text: "Regate del perro rabioso",
            star: true
        },

        {
            text: "Mordida del perro rabioso.",
            star: false
        },

        {
            text: "Pase trasero de salto.",
            star: false
        }
    ]
},

{
    id: "hino",
    name: "Ryoma Hino",

    normal: [
        "Duo de oro Uruguayo (Victorino)",
        "Twister Step.",
        "Tiro del dragón.",
        "Tiro del dragón elevado.",
        "Rodillazo aéreo.",
        "Tiro tornado.",
        "Tiro tornado a máximo poder.",
        "Dragón Tiger Shot (Hyuga).",
        "Carga Tornado.",
        "Regate Tornado veloz.",
        "Pase Dragón.",
        "Rising Tornado Volley.",
        "Tiro tornado a doble velocidad de Triple giro.",
        "Rodillazo Volador.",
        "Cabezazo de salto de dragón.",
        "Flame Tornado Shot.",
        "Tiro tornado de doble giro volador.",
        "Regate Sudamericano.",
        "Duo Tigre - Dragón (Hyuga)",
        "Entrada Tornado."
    ],

    special: [
        {
            text: "Tiro Tornado de doble giro a doble velocidad",
            star: true
        },

        {
            text: "Duo Imbatible (Victorino)",
            star: false
        },

        {
            text: "Raiju Tornado Shot (Hyuga)",
            star: false
        },

        {
            text: "Tiro Tornado a baja altura.",
            star: false
        }
    ]
},

{
    id: "callusias",
    name: "Callusias",

    normal: [
        "Atajada voladora.",
        "Puñetazo a dos manos.",
        "Puñetazo super enfocado.",
        "Nuevo Enfoque."
    ],

    special: [
        {
            text: "Atajada doble reacción",
            star: true
        },

        {
            text: "Atajada Dash.",
            star: false
        }
    ]
},

{
    id: "raphael",
    name: "Raphael",

    normal: [
        "Pase Flick.",
        "Regate Trucado.",
        "Pared Traviesa (Michael)",
        "Tiro Rebotante Trucado.",
        "Entrada Picada de balón.",
        "Paso adelante.",
        "Ruleta giratoria.",
        "Chilena de salto con finta."
    ],

    special: [
        {
            text: "Tiro Rebotante con finta",
            star: true
        },

        {
            text: "Chilena de Salto con Finta (Balones altos).",
            star: false
        },

        {
            text: "Chilena de salto con finta (Esquivable).",
            star: false
        },

        {
            text: "Skywalk Step.",
            star: false
        },

        {
            text: "Chilena salto triangular final (Michael).",
            star: false
        }
    ]
},

{
    id: "michael",
    name: "Michael",

    normal: [
            "Entrada inmóvil",
            "Regate bomba de tiempo",
            "F.C.P",
            "No Pressure Shot",
            "Pase solitario",
            "Angelical Dribble",
            "Escalera al cielo",
            "No motion cross",
            "Intercepción angelical",
            "Bomba de Tiempo de Extralargo alcance",
            "Pared Traviesa(Raphael)",
            "Muchas gracias",
            "Angel caído del cielo",
            "Control tranquilo",
            "Cabezazo alado",
            "Robo descuidado",
            "Disparo descuidado",
            "Regate Zigzag",
            "Chilena de Micael",
            "Contraremate solitario",
            "Combate Aéreo Angel",
            "Robo Trasero",
            "Simulación de Entrenamiento",
            "Disparo de Rebote calculado",
            "Matchup",
            "Regate Voltereta",
            "Detención de disparo",
        ],

    special: [
            {
                text: "Chilena salto triangular final (Raphael)",
                star: false,
                crossed: true
            },
            {
                text: "Entrada Contraespejo",
                star: false,
                crossed: true
            },
            {
                text: "Robo Aéreo Serio",
                star: false,
                crossed: true
            },
            {
                text: "¡Es Micael!",
                star: false,
                crossed: true
            },
            {
                text: "¡¡¡Come On Micael!!!",
                star: false,
                crossed: true
            },
            {
                text: "El Demonio del Campo",
                star: false,
                crossed: true
            },
            {
                text: "Tornado Arrow Raiju Shot",
                star: false,
                crossed: true
            },
            {
                text: "Bloqueo de Monserrat",
                star: false,
                crossed: true
            },
            {
                text: "Escalera al cielo frenado a mitad de camino",
                star: false,
                crossed: true
            },
            {
                text: "Intercepción Meteórica",
                star: false,
                crossed: true
            },
            {
                text: "Deslizamiento angelical V2",
                star: false,
                crossed: true
            },
            {
                text: "Milagroso disparo de dragón de penal",
                star: false,
                crossed: true
            },
            {
                text: "Tres Profecías...",
                star: false,
                crossed: true
            },
            {
                text: "Una Terrible Tragedia....",
                star: false,
                crossed: true
            },
            {
                text: "★Tornado Fire Demon★",
                star: true,
                crossed: true
            },
            {
                text: "★Un milimetro del cielo★",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "gozza",
    name: "Luliano Gozza",

    normal: [
        "Intercepción Dinámica.",
        "Pase Volador.",
        "Explosiva entrada deslizante.",
        "Embestida Dinámica.",
        "Cabezazo salto alto de despeje."
    ],

    special: [
        {
            text: "Entrada Dinámica",
            star: true
        },

        {
            text: "Bloqueo abdominal.",
            star: false
        }
    ]
},

{
    id: "zedane",
    name: "Zedane",

    normal: [
        "Intercepción Inteligente.",
        "Nimble Sliding.",
        "Pase a baja altura.",
        "Ataque Blanquinegro comandado (Juventus).",
        "Pase Elegante.",
        "Filtrado pase Elegante."
    ],

    special: [
        {
            text: "Ruleta en Cadena",
            star: true
        },

        {
            text: "Tiro Paso Penetrante.",
            star: false
        }
    ]
},

{
    id: "carolus",
    name: "Roberto Carolus",

    normal: [
        "Entrada Vertiginosa.",
        "Flat-Out Dribble.",
        "Bloqueo de tiros Bala.",
        "Intercepción a alta velocidad.",
        "Regate Bala.",
        "Cruzado perfecto.",
        "Patada de Larga distancia.",
        "Pase de finta.",
        "Pasos pre impacto."
    ],

    special: [
        {
            text: "Tiro Mellizo de doble diablo (Natureza)",
            star: false
        },

        {
            text: "Disparo de la zurda del diablo",
            star: true
        },

        {
            text: "Pase del diablo.",
            star: false
        },

        {
            text: "Disparo de corner cruzado del diablo.",
            star: false
        }
    ]
},

{
    id: "federiks",
    name: "Federiks",

    normal: [
        "Agil entrada deslizante.",
        "Regate Técnico.",
        "Nuevo avance técnico.",
        "Robo Técnico.",
        "Intercepción Técnica.",
        "Bloqueo de salto a último minuto.",
        "Cuatro Caballeros (Levin, Brolin, Larson)"
    ],

    special: [
        {
            text: "Regate Súper Técnico",
            star: true
        },

        {
            text: "Vaselina Técnica.",
            star: false
        },

        {
            text: "Cuatro Caballeros 2.0 (Brolin, Larson, Levin)",
            star: false
        }
    ]
},

{
    id: "larson",
    name: "Larson",

    normal: [
        "Cuatro Caballeros (Levin, Brolin, Federiks).",
        "Regate Veloz.",
        "Entrada a alta velocidad.",
        "Nuevo regate a alta velocidad.",
        "Entrada Supersónica.",
        "Robo anticipado.",
        "Bloqueo a alta velocidad.",
        "Bloqueo Supersónico."
    ],

    special: [
        {
            text: "S.S.S. (Speedy Sliding Shot)",
            star: true
        },

        {
            text: "Cuatro caballeros 2.0 (Levin, Brolin, Federiks.)",
            star: false
        },

        {
            text: "Las piernas más rápidas del mundo.",
            star: false
        }
    ]
},

{
    id: "dick",
    name: "Leon Dick",

    normal: [
        "Potente Bloqueo deslizante.",
        "Potente Entrada.",
        "Disparo Megaton.",
        "Regate Megaton.",
        "Pase Megaton.",
        "Bloqueo de alta potencia.",
        "Entrada cargada."
    ],

    special: [
        {
            text: "Ataque del equipo naranja (Cualquier Holandés).",
            star: false
        },

        {
            text: "Intercepción Megaton",
            star: true
        }
    ]
},

{
    id: "klismann",
    name: "Ruud Klismann",

    normal: [
        "Pase curvo preciso.",
        "Regate a doble paso.",
        "Fútbol Total (Holandeses).",
        "Regate suave.",
        "Tiro Preciso."
    ],

    special: [
        {
            text: "Pase Sterk",
            star: true
        },

        {
            text: "Disparo de rabona.",
            star: false
        }
    ]
},

{
    id: "ramirez",
    name: "Hugo Ramirez",

    normal: [
        "Paso de Hugo.",
        "Slaigh Pass.",
        "Straight Shot.",
        "Short Rally.",
        "Filtrado de Hugo."
    ],

    special: [
        {
            text: "Swing Shot",
            star: true
        },

        {
            text: "Intimidación de Hugo.",
            star: false
        }
    ]
},

{
        id: "kiyora",
        name: "Jin Kiyora",

        normal: [
            "Intercepción miniatura",
            "Bloqueo Breakdance",
            "Control Breakdance",
            "Regate ágil",
            "Entrada a baja altura",
            "Corte de regreso",
            "Pase previsible",
            "Regate pequeño",
            "Disparo Breakdance.",
            "Embestida en picada.",
            "Marcaje pequeño.",
            "Avance al límite",
            "Control Cruzado",
            "Regate diminuto",
            "Elevación de Balón"
        ],

        special: [
            {
                text: "Pase al límite.",
                star: false,
                crossed: true
            },
            {
                text: "Elección de lado",
                star: false,
                crossed: true
            },
            {
                text: "BreakDance",
                star: false,
                crossed: true
            },
            {
                text: "Presion de perros de caza (Kurona)",
                star: false,
                crossed: true
            },
            {
                text: "Disparo Backspin a alta velocidad",
                star: true,
                crossed: true
            }
        ]
    },

{
        id: "sae",
        name: "Sae Itoshi",

        normal: [
            "Tiro ajustado",
            "Regate numérico",
            "Choque controlado",
            "Pase perfecto",
            "Danza numérica.",
            "Tijeras a alta velocidad.",
            "Pase con efecto.",
            "Entrada deslizante.",
            "Control perfecto.",
            "Abrumadora diferencia.",
            "Nuevo Pase perfecto.",
            "Diferencia abrumadora.",
            "Giro mágico.",
            "Escape perfecto.",
            "Pase numerico.",
            "Cruzado perfecto.",
            "Pase exterior.",
            "Finta de último minuto.",
            "Pase ultra curvo.",
            "Análisis pre partido",
            "Control Perfecto",
            "Provocación con el balón",
            "Saque Inicial",
            "Avance Perfecto",
            "Pase sin control",
            "Preparación",
            "Robo Sencillo"
        ],

        special: [
            {
                text: "Angel y Demonio (Shidou)",
                star: false,
                crossed: true
            },
            {
                text: "Control de último momento",
                star: false,
                crossed: true
            },
            {
                text: "Me Voy",
                star: false,
                crossed: true
            },
            {
                text: "Drive Shot.",
                star: false,
                crossed: true
            },
            {
                text: "Ataque numeroso.",
                star: false,
                crossed: true
            },
            {
                text: "Pase Curvo Perfecto",
                star: false,
                crossed: true
            },
            {
                text: "Regates Perfectos Consecutivos",
                star: false,
                crossed: true
            },
            {
                text: "Apuesta Motivadora",
                star: false,
                crossed: true
            },
            {
                text: "Egoista (Aiku)",
                star: false,
                crossed: true
            },
            {
                text: "Quiero tus alas (Shidou)",
                star: true,
                crossed: true
            }
        ]
    },

{
        id: "lavinho",
        name: "Lavinho",

        normal: [
            "Danza mariposa.",
            "Apertura de alas.",
            "Presentación al mundo.",
            "Desequilibrio mariposa.",
            "Juego libre.",
            "Pase creativo.",
            "Pinpoint Pass.",
            "Finta con estilo.",
            "Pases creativos artísticos (Pierre).",
            "¡Voy a salir!",
            "¡Celebración mariposa!",
            "Burla Mariposa",
            "Reto de lavinho",
            "¡Riquísimo! (Bachira)",
            "Vuelo Mariposa",
            "Celebración mariposa"
        ],

        special: [
            {
                text: "Dios Mariposa",
                star: false,
                crossed: true
            },
            {
                text: "Regate compacto con finta.",
                star: false,
                crossed: true
            },
            {
                text: "¡Tada!",
                star: false,
                crossed: true
            },
            {
                text: "Nueva elevación mariposa",
                star: false,
                crossed: true
            },
            {
                text: "¡Diversión!",
                star: false,
                crossed: true
            },
            {
                text: "Remate infiltrado con finta",
                star: true,
                crossed: true
            }
        ]
    },

{
        id: "snuffy",
        name: "Marc Snuffy",

        normal: [
            "Cabeceó fénix.",
            "Regate corona.",
            "Entrada renacida.",
            "Pase en picado.",
            "Pase super preciso.",
            "Sigan el plan.",
            "Control Fénix.",
            "Regate Fénix.",
            "Nueva Visión fénix.",
            "Intercepción Fénix.",
            "Avance Danzante",
            "Pase Super Curvo",
            "Reto de Snuffy",
            "Avance Triunfante",
            "Duo copión (Reo)",
            "Análisis ojo de águila",
            "Perdona"
        ],

        special: [
            {
                text: "Intercepción planeada.",
                star: false,
                crossed: true
            },
            {
                text: "Regate Corona Curvo",
                star: false,
                crossed: true
            },
            {
                text: "Disparo pasado y futuro (Barou).",
                star: false,
                crossed: true
            },
            {
                text: "Sesión de entrenamiento",
                star: false,
                crossed: true
            },
            {
                text: "El Mejor Jugador del Planeta",
                star: false,
                crossed: true
            },
            {
                text: "¡Silencio!",
                star: false,
                crossed: true
            },
            {
                text: "De aquí hasta mi retiro... Soy el mejor jugador del mundo",
                star: true,
                crossed: true
            },
            {
                text: "¡A trabajar!",
                star: true,
                crossed: true
            }
        ]
    },

{
        id: "prince",
        name: "Chris Prince",

        normal: [
            "Bloqueo titan.",
            "Intercepción Magnífica.",
            "Apuesta al futuro.",
            "Entrada fuerza máxima.",
            "Pase inglés.",
            "Carrera Titan.",
            "Patético tu disparo.",
            "Intimidación del héroe perfecto.",
            "¡Bravo!",
            "¡¡Agua Prince!!",
            "Elevación Principe",
            "Desafío de Prince",
            "Pase curvado",
        ],

        special: [
            {
                text: "KnuckleBall",
                star: false,
                crossed: true
            },
            {
                text: "Remate del individualista N1",
                star: false,
                crossed: true
            },
            {
                text: "Pase Ascendente",
                star: false,
                crossed: true
            },
            {
                text: "Duo Egoísta (Rin)",
                star: false,
                crossed: true
            },
            {
                text: "Emoción Egoista",
                star: false,
                crossed: true
            },
            {
                text: "Abrumenlos city.",
                star: false,
                crossed: true
            },
            {
                text: "★El Héroe Perfecto★",
                star: true,
                crossed: true
            },
        ]
    },

{
    id: "luna",
    name: "Leonardo Luna",

    normal: [
            "Regate Español.",
            "Avance Furioso.",
            "Control español.",
            "Bicicletas a alta velocidad.",
            "Giro Español.",
            "¡Te estoy robando!",
            "Movimientos Españoles",
        ],

    special: [
            {
                text: "Entrada Mundial (Loki, Dada Silva, Blake).",
                star: false,
                crossed: true
            },
            {
                text: "Diferencia de nivel mundial.",
                star: false,
                crossed: true
            },
            {
                text: "★¿De verdad piensas que puedes ganarme?★",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "loki",
    name: "Julian Loki",

    normal: [
            "Very Slow.",
            "Remate del N1.",
            "Cabeceó Nórdico.",
            "Intercepción flash.",
            "Intercepción a alta velocidad.",
            "Entrada deslizante.",
            "Regate Danzante rápido.",
            "Pared talentosa (Pierre)",
            "bloqueó nórdico.",
            "Impulso Veloz.",
            "Control Veloz.",
            "Robo Nórdico.",
            "Intmidante presencia nórdica.",
            "Veloz regate Zigzag.",
            "Pase Veloz",
            "Maestro Y Alumno. (Rin)",
            "Entrada Veloz.",
            "Marcaje a alta velocidad.",
            "Toques suaves",
        ],

    special: [
            {
                text: "Bloqueo del Dios de la velocidad",
                star: false,
                crossed: true
            },
            {
                text: "Super Control en carrera",
                star: false,
                crossed: true
            },
            {
                text: "Doble Intercepción (Nagi)",
                star: false,
                crossed: true
            },
            {
                text: "Super Sprint",
                star: false,
                crossed: true
            },
            {
                text: "Disparo a velocidad completa.",
                star: false,
                crossed: true
            },
            {
                text: "Loco y Arrogante (Hugo)",
                star: false,
                crossed: true
            },
            {
                text: "Ataque Nueva Francia (Charles, Hugo)",
                star: false,
                crossed: true
            },
            {
                text: "¿It's Okay?",
                star: false,
                crossed: true
            },
            {
                text: "Entrada Mundial (Luna, Silva, Blake)",
                star: false,
                crossed: true
            },
            {
                text: "Maldito Lunatico (Rin)",
                star: false,
                crossed: true
            },
            {
                text: "★Disparo del Dios nordico★",
                star: true,
                crossed: true
            },
        ]
},

{
        id: "charles",
        name: "Charles Chevalier",

        normal: [
            "Robo Travieso",
            "Bloqueo Kamikaze",
            "Pase Redirigido",
            "Regate Duende Escurridizo",
            "Intercepción Alocada",
            "Centro Alocado",
            "¡Te cache!",
            "Aburrido juego",
            "Finta Malévola",
            "¡Nadie pasa del área!",
            "Pase a un Toque",
            "Regate veloz",
            "¡No me interesa!",
            "Regate en angulo recto",
            "¡Impresionante!",
            "Recuperación previa",
            "Control Travieso",
            "Ladrón Escurridizo",
            "Asqueroso",
            "Avance Travieso",
            "Waos",
            "Robo Sorpresivo",
            "Pase Alocado"
        ],

        special: [
            {
                text: "Disparo Duende",
                star: false,
                crossed: true
            },
            {
                text: "Duo pervertido (Shidou)",
                star: false,
                crossed: true
            },
            {
                text: "Ataque Nueva Francia (Hugo, Loki)",
                star: false,
                crossed: true
            },
            {
                text: "No les damos ni un respiro (Hugo)",
                star: false,
                crossed: true
            },
            {
                text: "¡Marquemos juntos! (Shidou)",
                star: false,
                crossed: true
            },
            {
                text: "¡Impresionante! (Rin)",
                star: false,
                crossed: true
            },
            {
                text: "Los locos más locos (Shidou)",
                star: false,
                crossed: true
            },
            {
                text: "Regate Duende Desatado",
                star: false,
                crossed: true
            },
            {
                text: "Sprint Inspirado",
                star: false,
                crossed: true
            },
            {
                text: "Centro de Rabona Cruzado",
                star: true,
                crossed: true
            },
            {
                text: "Final Boss",
                star: true,
                crossed: true
            }
        ]
    },

{
    id: "lorenzo",
    name: "Don Lorenzo",

    normal: [
            "Regate Zombie.",
            "Pase muerto viviente.",
            "Fake Shot.",
            "Marcaje de muerto viviente.",
            "Amague Zombie.",
            "Adiós x millones",
            "Mareo con el balón",
            "Trabajen Ubers (Barou)",
            "Tranquilo gatito",
            "Intercepción Zombie.",
            "Control muerto viviente.",
            "Guau Guau!",
            "Análisis del valor.",
            "Freno zombie.",
            "Entrada Fuerte.",
            "Paredes de empleados (Ubers)",
            "Serie de pases de trabajadores.",
            "Pase mortífero",
            "Entrada Muerta",
            "Carrera zombie",
            "Tambaleó Zombie",
            "Pase Acrobático",
            "Búsqueda de Hueso",
        ],

    special: [
            {
                text: "Bloqueo Facial Zombie",
                star: false,
                crossed: true
            },
            {
                text: "Daaaah",
                star: false,
                crossed: true
            },
            {
                text: "Aparición Sorpresiva",
                star: false,
                crossed: true
            },
            {
                text: "Intimidación Zombie",
                star: false,
                crossed: true
            },
            {
                text: "Muerto viviente.",
                star: false,
                crossed: true
            },
            {
                text: "Combinación León x Zombie (Barou)",
                star: false,
                crossed: true
            },
            {
                text: "Duo de defensa de Ubers (Aiku)",
                star: false,
                crossed: true
            },
            {
                text: "★Rebelión (Ubers)★",
                star: true,
                crossed: true
            },
            {
                text: "★Avance ladrón de dinero★",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "ness",
    name: "Alexis Ness",

    normal: [
            "Regate mágico",
            "Intercepción fantasiosa",
            "Centro Ilusorio",
            "Danza de Hadas",
            "Finta flexible.",
            "Regate ágil flexible.",
            "Cruzado perfecto.",
            "Pase Attaboy.",
            "Pase de fantasía.",
            "Pase curvo.",
            "Control Mágico",
            "Mal chico.",
            "Hacer tiempo.",
            "Pase a un toque.",
            "Carrera mágica.",
        ],

    special: [
            {
                text: "Mago y Emperador  (Kaiser)",
                star: false,
                crossed: true
            },
            {
                text: "¡Es el mejor gol que he visto en mi vida! (Kaiser)",
                star: false,
                crossed: true
            },
            {
                text: "Te odio (Isagi, Kaiser)",
                star: false,
                crossed: true
            },
            {
                text: "Hora Mágica.",
                star: false,
                crossed: true
            },
            {
                text: "Antiguo Pase mágico.",
                star: false,
                crossed: true
            },
            {
                text: "Intercepción Mágica.",
                star: false,
                crossed: true
            },
            {
                text: "Juego Imposible (Kaiser)",
                star: false,
                crossed: true
            },
            {
                text: "★¡Pase rebelión!★",
                star: true,
                crossed: true
            },
        ]
},

{
        id: "kaiser",
        name: "Michael Kaiser",

        normal: [
            "Regate emperador.",
            "Impacto Kaiser Caótico.",
            "Intercepción soberana.",
            "Finta pre impacto.",
            "Lectura prematura.",
            "Pared Emperador - Rey demonio (Isagi).",
            "Volea del Kaiser.",
            "Despeje de impacto.",
            "Giro del Kaiser.",
            "Freno prematuro.",
            "Caño imperial.",
            "Pase enemigo.",
            "Kaiser Impact original.",
            "Control Emperador.",
            "Impacto Fijado.",
            "Avance Imperial.",
            "Impacto Magnus Imperfecto.",
            "Cambio de ritmo.",
            "Hora de la ejecución.",
            "Entrada duo del Bastard (Isagi)",
            "Ladrón de escena",
            "Defensa doble leída",
            "Regate nuevo yo",
            "Entrada Triunfal",
            "Remate Obsesivo",
            "Unidos al equipo",
            "Metavisión",
            "Tiro punto fijado",
            "Movimiento del emperador",
            "Cerdo de mierda",
            "Remate relampago",
            "Calma, Calma, Calma"
        ],

        special: [
            {
                text: "Lucha mantenida",
                star: false,
                crossed: true
            },
            {
                text: "Impacto Kaiser Desatado",
                star: false,
                crossed: true
            },
            {
                text: "Despeje del emperador",
                star: false,
                crossed: true
            },
            {
                text: "Impacto Magnus super curvo",
                star: false,
                crossed: true
            },
            {
                text: "Renacimiento",
                star: false,
                crossed: true
            },
            {
                text: "Juego imposible (Ness)",
                star: false,
                crossed: true
            },
            {
                text: "Pase Magnus.",
                star: false,
                crossed: true
            },
            {
                text: "Te Odio (Ness, Isagi)",
                star: false,
                crossed: true
            },
            {
                text: "¡Es el mejor gol que he visto en mi vida! (Kaiser)",
                star: false,
                crossed: true
            },
            {
                text: "Mago y Emperador (Ness)",
                star: false,
                crossed: true
            },
            {
                text: "Impacto Kaiser Directo (Isagi)",
                star: false,
                crossed: true
            },
            {
                text: "Duo de bastardos (Noa)",
                star: false,
                crossed: true
            },
            {
                text: "Impacto Magnus",
                star: true,
                crossed: true
            }
        ]
    },

{
    id: "igaguri",
    name: "Igaguri Gurimu",

    normal: [
            "Entrada sucia.",
            "Regate del Monje.",
            "Pase milagroso.",
            "Robo malicioso.",
            "Avance provocador.",
            "Intercepción sucia.",
            "Monje y Dragón (Shidou)",
            "Disparo Oportuno",
            "Última oportunidad (Noa)",
        ],

    special: [
            {
                text: "Entrada salvadora.",
                star: false,
                crossed: true
            },
            {
                text: "Sacrificio para ganar",
                star: false,
                crossed: true
            },
            {
                text: "★Defensa Milagrosa★",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "niou",
    name: "Kazuma Niou",

    normal: [
            "Marcaje Cerrado.",
            "Bloqueo Perro salvaje.",
            "Bloqueo Ingles.",
            "Entrada salvaje.",
            "Reducción Salvaje.",
        ],

    special: [
            {
                text: "Centrales de Hierro (Aiku)",
                star: false,
                crossed: true
            },
            {
                text: "Muro de Hierro (Aiku, Teppei)",
                star: false,
                crossed: true
            },
            {
                text: "★Presion doberman★",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "sendou",
    name: "Shuuto Sendou",

    normal: [
            "Disparo estrella.",
            "Pared del delantero de Japón.",
            "Chilena de bloqueo defensivo.",
            "Disparo estrella V2.",
            "Barrida de la Hiena.",
            "Estiramiento superestrella.",
            "Pase al estrellato",
            "¡Lucharé hasta lleno de calambres!",
            "Sobrevivientes de Japón (Aiku)",
            "Control superestrella",
            "Pase al estrellato",
            "Pase artillero.",
            "Pase Preciso.",
            "Análisis estadístico.",
            "Relajada Estrella (Aiku).",
        ],

    special: [
            {
                text: "Pared Hiena x León (Barou)",
                star: false,
                crossed: true
            },
            {
                text: "Combinación artillería de Ubers (Barou)",
                star: false,
                crossed: true
            },
            {
                text: "¡Sendou! (Aiku.",
                star: false,
                crossed: true
            },
            {
                text: "Bloqueo de la superestrella.",
                star: false,
                crossed: true
            },
            {
                text: "Cabeceo de la hiena",
                star: false,
                crossed: true
            },
            {
                text: "★Rebelión (Barou)★",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "nanase",
    name: "Nanase Nijiro",

    normal: [
            "Pared ordinaria.",
            "Intercepción Fiel.",
            "Pase Rápido.",
            "Carrera Ordinaria.",
            "Regate Campesino de retención.",
            "Robo Fiel.",
            "Control ambidiestro.",
            "Carrera Ordinaria.",
            "Pared Ordinaria (Isagi)",
        ],

    special: [
            {
                text: "Pared destructora (Rin).",
                star: false,
                crossed: true
            },
            {
                text: "★Pase a dos piernas Fiel★",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "teppei",
    name: "Neru Teppei",

    normal: [
            "Entrada en carrera.",
            "Marcaje Veloz.",
            "Bloqueo a alta velocidad.",
            "Intercepción Rápida.",
            "Carrera a alta velocidad.",
        ],

    special: [
            {
                text: "Muro de Hierro (Aiku, Niou)",
                star: false,
                crossed: true
            },
            {
                text: "★Persecución A alta velocidad★",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "raichi",
    name: "Raichi Jingo",

    normal: [
            "Entrada Sexy.",
            "Carrera Bulldog.",
            "Intercepción Sexy.",
            "Oportunidad Sexy.",
            "Pase segunda oportunidad.",
            "Marca Obstinada.",
            "Freno bulldog",
            "Desvío Sexy.",
            "Duelista Sexy.",
            "Pase Bulldog.",
            "Intercepción Bulldog.",
            "Marcaje duo tiburón (Kurona).",
            "¡¡Por fin es mi turno!!",
            "Súper Carrera Sexy",
            "¡Lo hicieron excelente!",
            "¡¡Es falta arbi!!",
            "Acosador Provocador",
            "A donde vas!?",
        ],

    special: [
            {
                text: "Bloqueo Bulldog.",
                star: false,
                crossed: true
            },
            {
                text: "Control Sexy.",
                star: false,
                crossed: true
            },
            {
                text: "¡A sus servicios!",
                star: false,
                crossed: true
            },
            {
                text: "Dupla defensiva del Bastard (Gagamaru)",
                star: false,
                crossed: true
            },
            {
                text: "Poderosa Frustración",
                star: false,
                crossed: true
            },
            {
                text: "★Marcaje Transportador★",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "kurona",
    name: "Kurona Ranze",

    normal: [
            "Regate Orbitante",
            "Despeje tiburón",
            "Paso Orbitante",
            "Pared dos vs dos ¡Dos!",
            "Marcaje Duo Tiburón (Raichi).",
            "Intercepción de Órbita.",
            "Control Planetario",
            "Pase Tiburón.",
            "Pase Curvado.",
            "Estiramiento Tiburón.",
            "Entrada Tiburón.",
            "Pase Nuevo Tiburón.",
            "Duelo en el agua",
            "Vamos ¡Vamos!",
            "Carrera tiburón",
            "Pase curvo ¡Curvo!",
        ],

    special: [
            {
                text: "Disparo Mordida",
                star: false,
                crossed: true
            },
            {
                text: "Saltos Orbitantes.",
                star: false,
                crossed: true
            },
            {
                text: "Presión de perros de Caza (Kurona)",
                star: false,
                crossed: true
            },
            {
                text: "Entrada Agresiva",
                star: false,
                crossed: true
            },
            {
                text: "★Juego Planetario★",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "gagamaru",
    name: "Gin Gagamaru",

    normal: [
            "Zarpaso.",
            "Tapada a una mano.",
            "Pase largo del Oso.",
            "Salvada rápida.",
            "Pase al contraataque",
            "Despeje cabeceó alto",
            "Disparo último minuto.",
            "Cabeceó del Oso",
            "disparo del oso",
            "Tacón Shot",
            "Intercepción de tacón",
            "Bloqueo En Picado.",
            "Pase de Larga distancia.",
            "Ese disparo no es nada nuevo.",
            "Intercepción Del Oso.",
        ],

    special: [
            {
                text: "Bloqueo de tacón.",
                star: false,
                crossed: true
            },
            {
                text: "Dupla defensiva del Bastard.",
                star: false,
                crossed: true
            },
            {
                text: "Veamos que tienes",
                star: false,
                crossed: true
            },
            {
                text: "Salvada de último minuto",
                star: false,
                crossed: true
            },
            {
                text: "Solo es una mera copia",
                star: false,
                crossed: true
            },
            {
                text: "Dios Guardian Nipón",
                star: false,
                crossed: true
            },
            {
                text: "★Bloqueo domabestias★.",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "niko",
    name: "Niko Ikki",

    normal: [
            "Defensa radar.",
            "Entrada torre de control.",
            "Pase rápido.",
            "Area segura",
            "Robo fácil",
            "Intercepción Radar",
            "Control desapercibido",
            "Disparo escondido",
            "Retención válida.",
            "Control de Torre.",
            "Despeje de control.",
            "Destrozó de sueños.",
            "Análisis Fijo.",
            "Pase analítico.",
        ],

    special: [
            {
                text: "Bloqueo facial torre de control.",
                star: false,
                crossed: true
            },
            {
                text: "Fijado",
                star: false,
                crossed: true
            },
            {
                text: "Esto me hace sentir vivo",
                star: false,
                crossed: true
            },
            {
                text: "★Lectura espacial★.",
                star: true,
                crossed: true
            },
            {
                text: "★Rebelión (Barou)★",
                star: true,
                crossed: true
            },
            {
                text: "★Plan de Ubers★",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "aryu",
    name: "Aryu Jyubei",

    normal: [
            "Defensa glam.",
            "Súper despeje Glam.",
            "Cabeceó hermoso.",
            "Juego antimasoquista.",
            "Intercepción Glam.",
            "Bloqueo Glam.",
            "Pase Glam.",
            "Pase sin control Glam.",
            "Pase super alto glam",
            "Bloqueo reducido Glam",
            "Pose victoriosa",
            "Alegría Glam",
        ],

    special: [
            {
                text: "Bloqueo Salvador.",
                star: false,
                crossed: true
            },
            {
                text: "Super Cabezazo aéreo.",
                star: false,
                crossed: true
            },
            {
                text: "Combinación del Top (Rin)",
                star: false,
                crossed: true
            },
            {
                text: "★Defensa Judo★",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "hiori",
    name: "Hiori Yo",

    normal: [
        "Regates creativos.",
        "Centro helado.",
        "Intercepción rompehielos.",
        "Entrada quebrante.",
        "Juego Frío.",
        "Pase digno.",
        "Disparo sin dudas",
        "Paredes con el número 1",
        "regate creativo",
        "Bloqueo Básico",
        "regate creativo v2",
        "Control Helado.",
        "Pase sin Exhibirse.",
        "Tiro Helado.",
        "Elevación de Tacón."
    ],

    special: [
        {
            text: "Disparo sin dudar.",
            star: false
        },

        {
            text: "Cuervo X Sadico (Karasu)",
            star: false
        },

        {
            text: "Robo Rompe Cadenas.",
            star: false
        },

        {
            text: "Pase al más digno.",
            star: false
        },

        {
            text: "Analisis del campo",
            star: false
        },

        {
            text: "Centro sin mirar.",
            star: false
        },

        {
            text: "Dupla de Oro del Bastard (Isagi)",
            star: false
        },

        {
            text: "Disparo Sadico",
            star: true
        }
    ]
},

{
    id: "aiku",
    name: "Oliver Aiku",

    normal: [
            "Bloqueo 80 Millones.",
            "Disparo ex-delantero.",
            "Bloqueo aéreo.",
            "Despeje serpenteante.",
            "Robo de apoyo.",
            "Aumento de posibilidades.",
            "Arrestada entrada policial.",
            "Intimicdción del capitan.",
            "Control Policial.",
            "Marcaje Duro.",
            "Pase Cabeza Dura.",
            "Lectura Perfecta.",
            "No tan rápido Ladrón",
            "Reducción de posibilidades",
            "Pase de Cabeza",
            "Despeje cabeza dura",
            "Emoción del capitán",
            "Potente entrada policial",
            "Llegaste Justo a tiempo",
        ],

    special: [
            {
                text: "Cachorro y Policía (Isagi).",
                star: false,
                crossed: true
            },
            {
                text: "Duo de defensa de Ubers (Lorenzo)",
                star: false,
                crossed: true
            },
            {
                text: "Entrada Salvadora.",
                star: false,
                crossed: true
            },
            {
                text: "Tregua del equipo.",
                star: false,
                crossed: true
            },
            {
                text: "Emocion del capitán de Japón",
                star: false,
                crossed: true
            },
            {
                text: "Somos débiles",
                star: false,
                crossed: true
            },
            {
                text: "Egoista (Sae).",
                star: false,
                crossed: true
            },
            {
                text: "Muro de Hierro (Niou, Teppei)",
                star: false,
                crossed: true
            },
            {
                text: "Centrales de Hierro (Niou).",
                star: false,
                crossed: true
            },
            {
                text: "Ubers (Barou  Lorenzo, Aryu)",
                star: false,
                crossed: true
            },
            {
                text: "El Capitan Oliver Aiku",
                star: false,
                crossed: true
            },
            {
                text: "★Estadistica en contra★",
                star: true,
                crossed: true
            },
            {
                text: "★Rebelión (Barou)★",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "kunigami",
    name: "Rensuke Kunigami",

    normal: [
            "Pase Heróico.",
            "Disparo lejano.",
            "Heroico cabeceó.",
            "Robó al villano.",
            "Regate brusco.",
            "Aceleración heroica",
            "Heroico desvío.",
            "Control sobre la marcha",
            "Pared Héroe X Mounstro. (Bachira)",
            "Gracias por ese pase.",
            "Intercepción Heroica.",
            "Entrada Potente.",
            "Cabezazo en Picada defensivo.",
            "Tridente Perfecto (Reo, Chigiri)",
            "Pase de espalda.",
            "Finta Heroica.",
            "Pase Marcaje Cerrado.",
            "Regate Asesino.",
            "Cabezazo doble torre.",
            "Dupla del Bastard (Ness, Kaiser).",
            "Duo en supervivencia (Reo)",
            "Avance Comodín",
            "Inicio de marcaje.",
            "Robo aliado",
            "Punto Ideal",
            "Cañonazo Explosivo",
            "Control Heróico",
            "Disparo de distancia Lejana",
            "Lucha por el balón",
            "Eres muy codicioso!",
            "Presión combinada (Reo)",
        ],

    special: [
            {
                text: "¿Wild... Card?",
                star: false,
                crossed: true
            },
            {
                text: "Pase antiheroe",
                star: false,
                crossed: true
            },
            {
                text: "Combinacion del Bastard (Hiori y Isagi)",
                star: false,
                crossed: true
            },
            {
                text: "Firme Retención",
                star: false,
                crossed: true
            },
            {
                text: "¡¡¡Todos superados!!!",
                star: false,
                crossed: true
            },
            {
                text: "Despeje Heroico.",
                star: false,
                crossed: true
            },
            {
                text: "Disparo Sin Rotación.",
                star: false,
                crossed: true
            },
            {
                text: "Disparo de Zurda Poderosa.",
                star: false,
                crossed: true
            },
            {
                text: "★Marcaje al villano★",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "reo",
    name: "Reo Mikage",

    normal: [
            "Copia 1.",
            "Copia 2.",
            "Copia 3.",
            "Regate Planetario.",
            "Disparo dragón.",
            "Regate numérico.",
            "Despeje Policial.",
            "Disparo ángulo ajustado.",
            "Despeje gran ocasión.",
            "Defensa camaleón",
            "Regate ángulo recto",
            "Disparo del 99%",
            "Cabeceó heróico",
            "Disparo giroscopio",
            "Marcaje doberman",
            "Entrada camaleón",
            "Entrada deslizante",
            "Robo camaleón",
            "Retención camaleón",
            "Tridente Perfecto (Chigiri, Kunigami)",
            "Duo en supervivencia (Kunigami)",
            "Disparo deslizante.",
            "Tiro súper curvo.",
            "Control camaleón.",
            "Frenado rápido.",
            "Amague con pase.",
            "Nuevo Control Camaleón",
            "Pase Super Curvo",
            "Remate Curvo",
            "No te creas tanto animal",
            "Pausa Fresca",
            "Intercepción del Camaleón",
        ],

    special: [
            {
                text: "Duo de ensueño (Nagi)",
                star: false,
                crossed: true
            },
            {
                text: "Regate Corona Curvo",
                star: false,
                crossed: true
            },
            {
                text: "Desprecio del mejor del mundo",
                star: false,
                crossed: true
            },
            {
                text: "Nucleo del tridente",
                star: false,
                crossed: true
            },
            {
                text: "Choque idiota",
                star: false,
                crossed: true
            },
            {
                text: "Juego por si mismo",
                star: false,
                crossed: true
            },
            {
                text: "Tiro del 44",
                star: false,
                crossed: true
            },
            {
                text: "El Camaleón del Manshine",
                star: false,
                crossed: true
            },
            {
                text: "Robo Camaleón",
                star: false,
                crossed: true
            },
            {
                text: "Disparo Itoshi",
                star: false,
                crossed: true
            },
            {
                text: "Doble ataque Bachira (Bachira)",
                star: false,
                crossed: true
            },
            {
                text: "Dupla del Hakuho (Nagi).",
                star: false,
                crossed: true
            },
            {
                text: "Combinación del futuro (Prince).",
                star: false,
                crossed: true
            },
            {
                text: "★Copia perfecta★",
                star: true,
                crossed: true
            },
            {
                text: "★Tiro del camaleón★",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "otoya",
    name: "Otoya Eita",

    normal: [
            "Intercepción Ninja.",
            "Robó Ninja.",
            "Disparo calmado.",
            "Regate Ninja",
            "Pase sin control.",
            "Regate Ninja.",
            "Ninja Step.",
            "Antiguo juego de Japón (Karasu y Chigiri)",
            "Control Trasero.",
            "Control Ninja.",
            "Amague Victorioso.",
            "Ataque Ninja.",
            "Ataque Zigzag.",
            "Robo ciego",
            "Tiro Ninja.",
            "Disparo Terrestre.",
            "Paso Sigiloso",
        ],

    special: [
            {
                text: "Volea Ninja Paw Paw.",
                star: false,
                crossed: true
            },
            {
                text: "Pared del 3er y 4to (Karasu).",
                star: false,
                crossed: true
            },
            {
                text: "Nuevo juego de Japón (Karasu, Hiori)",
                star: false,
                crossed: true
            },
            {
                text: "Duo del Barcha de oro (Bachira).",
                star: false,
                crossed: true
            },
            {
                text: "Matchup Sorpresivo",
                star: false,
                crossed: true
            },
            {
                text: "★Heraldo de la victoria★",
                star: true,
                crossed: true
            },
            {
                text: "★Tridente de robos (Himizu, Otoya, Karasu)★",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "nagi",
    name: "Nagi Seishiro",

    normal: [
            "Chilena con Amague.",
            "Regreso a 0.",
            "Intercepción de Tacón.",
            "Regate con espalda.",
            "Toque de vida.",
            "Chilena motivada.",
            "Control de tacón sorpresivo.",
            "Disparo de volea.",
            "Disparo Post control.",
            "Control con Hombro",
            "Nuevo Control de balón.",
            "Disparo motivado.",
            "Nuevo Juego creativo.",
            "Disparo de Volea tumba reyes.",
            "Elevación de Tacón.",
            "Intercepción Exterior.",
            "Control de cebo.",
            "Ataque BreakDance.",
            "Giro Trampa.",
            "Pase sin control.",
            "Aún no me quiero ir.",
            "Disparo ángulo ajustado.",
            "Duo del equipo V (Zantetsu)",
            "Bloqueo Salvador.",
            "Pared Jet de Muerte (Zantetsu)",
            "Bloqueo Doble cabeza (Barou)",
            "Punto Centrado.",
            "Formula ganadora.",
            "Disparo Sencillo.",
            "Motivación Ganadora",
            "Chispazo de Emoción",
        ],

    special: [
            {
                text: "Disparo de muerte.",
                star: false,
                crossed: true
            },
            {
                text: "Doble toque de Pie a hombro.",
                star: false,
                crossed: true
            },
            {
                text: "Ego Encendido",
                star: false,
                crossed: true
            },
            {
                text: "Artilleria del Manshine (Agi)",
                star: false,
                crossed: true
            },
            {
                text: "Nuevo Control",
                star: false,
                crossed: true
            },
            {
                text: "Doble Intercepción (Loki)",
                star: false,
                crossed: true
            },
            {
                text: "Duo de sobrevivientes (Isagi)",
                star: false,
                crossed: true
            },
            {
                text: "Top 6 y Top 5 (Yukimiya)",
                star: false,
                crossed: true
            },
            {
                text: "Lucha contra tus demonios.",
                star: false,
                crossed: true
            },
            {
                text: "Disparo de Parkour (Zantetsu)",
                star: false,
                crossed: true
            },
            {
                text: "El mundo me está esperando.",
                star: false,
                crossed: true
            },
            {
                text: "¡Vamos Zantetsu! (Zantetsu)",
                star: false,
                crossed: true
            },
            {
                text: "Tridente del equipo V (Reo, Zantetsu)",
                star: false,
                crossed: true
            },
            {
                text: "Disparo de Volea con finta",
                star: false,
                crossed: true
            },
            {
                text: "Control de tacón y disparó.",
                star: false,
                crossed: true
            },
            {
                text: "Destronando al Rey (Isagi, Barou)",
                star: false,
                crossed: true
            },
            {
                text: "¡Finalmente llegó mi gran ocasión!",
                star: false,
                crossed: true
            },
            {
                text: "¿Maestro? (Prince)",
                star: false,
                crossed: true
            },
            {
                text: "Duo de Ensueño (Reo)",
                star: false,
                crossed: true
            },
            {
                text: "Dupla de Hakuho (Reo)",
                star: false,
                crossed: true
            },
            {
                text: "★¡Ey... Reo, quiero jugar un poco más★",
                star: true,
                crossed: true
            },
            {
                text: "★Rey X Muerte (Barou)★",
                star: true,
                crossed: true
            },
            {
                text: "★Volea de 5 Fases★",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "chigiri",
    name: "Chigiri Hyoma",

    normal: [
            "Aceleración Pantera.",
            "Bloqueo Pantera roja.",
            "Entrada veloz.",
            "Centro a máxima velocidad.",
            "Autopase.",
            "Regate Zigzag.",
            "Paredes Doble Jet (Zantetsu.)",
            "Entrada deslizante",
            "Pase rompe pierna.",
            "Entrada de alto riesgo.",
            "Finta alta velocidad",
            "Antiguo Juego de Japón (Karasu, Otoya)",
            "Tridente Perfecto (Kunigami, Reo)",
            "Finta Sónica.",
            "Robo a algo riesgo.",
            "Disparo curvado.",
            "Bloqueo en carrera.",
            "Regate Media luna.",
            "Ataque en carrera",
            "Intercepción de 44",
            "Paso acelerado.",
            "Frenado rápido",
            "Estiramiento de calambres",
            "Entrada Curvada",
            "Robo Pre-acción",
            "La! La! La!",
            "Control Pantera",
            "Control Pantera V2",
            "¡Mis piernas responden perfectamente!",
            "Matchup",
            "Disparo Veloz",
            "Centro Curvo lejano",
            "Disparo Mini Pantera",
            "Disparo de Alto Nivel",
            "Disparo de entrenamiento",
            "Estoy justo detrás",
        ],

    special: [
            {
                text: "Disparo 44° a la izquierda.",
                star: false,
                crossed: true
            },
            {
                text: "Hacerse Destacar",
                star: false,
                crossed: true
            },
            {
                text: "Avance Quebradiso",
                star: false,
                crossed: true
            },
            {
                text: "Aceleración Veloz",
                star: false,
                crossed: true
            },
            {
                text: "Es mi turno",
                star: false,
                crossed: true
            },
            {
                text: "Bloqueo Rapido",
                star: false,
                crossed: true
            },
            {
                text: "Aceleración rompe cadenas.",
                star: false,
                crossed: true
            },
            {
                text: "Disparo Parkour",
                star: false,
                crossed: true
            },
            {
                text: "Disparo de finta doble Jet (Zantetsu)",
                star: false,
                crossed: true
            },
            {
                text: "Duo del equipo Z (Isagi)",
                star: false,
                crossed: true
            },
            {
                text: "Ofensiva Critica (Kunigami)",
                star: false,
                crossed: true
            },
            {
                text: "Entrada de muerte.",
                star: false,
                crossed: true
            },
            {
                text: "★Acelera, Acelera y ¡Acelera!★",
                star: true,
                crossed: true
            },
            {
                text: "El más rápido corredor de blue lock.",
                star: false,
                crossed: true
            },
            {
                text: "★Isagi X Barou X Nagi X Chigiri (Isagi, Barou, Nagi)★",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "barou",
    name: "Barou Shoei",

    normal: [
            "Regate Super tosco.",
            "Intercepción Soberana.",
            "Disparo lejana distancia.",
            "Cabeceó del rey.",
            "Robo Hambriento.",
            "Disparo de acecho.",
            "Entrada del Rey.",
            "Elevación soberana.",
            "Finta soberana.",
            "Disparo ángulo elevado.",
            "Regate de toque tosco",
            "Cortado del rey.",
            "Carrera Soberana.",
            "Control de reinado.",
            "Disparo Devorador.",
            "Regate Súper Potente.",
            "Bloqueo Real.",
            "Control de doble toque.",
            "Recorte Ofensivo.",
            "Intimidación Real.",
            "Disparo del león",
            "Destruye Juego (Isagi).",
            "Disparo de Punto ciego.",
            "Te estaba esperando...",
        ],

    special: [
            {
                text: "Ataque Rey x Muerte (Nagi)",
                star: false,
                crossed: true
            },
            {
                text: "Superación del progidig (Nagi)",
                star: false,
                crossed: true
            },
            {
                text: "Dragon devorado (Karasu, Shidou)",
                star: false,
                crossed: true
            },
            {
                text: "combinación León X Zombie (Lorenzo)",
                star: false,
                crossed: true
            },
            {
                text: "Disparo de primera clase.",
                star: false,
                crossed: true
            },
            {
                text: "Pared rey X principe (Snuffy)",
                star: false,
                crossed: true
            },
            {
                text: "Pared Hiena X León (Sendou)",
                star: false,
                crossed: true
            },
            {
                text: "Combinación artillería de Ubers (Sendou)",
                star: false,
                crossed: true
            },
            {
                text: "Entrada Hambrienta (Rin)",
                star: false,
                crossed: true
            },
            {
                text: "Regate Fútbol Americano",
                star: false,
                crossed: true
            },
            {
                text: "Volea Hambrienta de León",
                star: false,
                crossed: true
            },
            {
                text: "Eres muy blando",
                star: false,
                crossed: true
            },
            {
                text: "Ego Contra Ego",
                star: false,
                crossed: true
            },
            {
                text: "Super Recorte Bestial",
                star: false,
                crossed: true
            },
            {
                text: "Decapitación",
                star: false,
                crossed: true
            },
            {
                text: "★Rey X Muerte★",
                star: true,
                crossed: true
            },
            {
                text: "★Ataque Tinieblas.★",
                star: true,
                crossed: true
            },
            {
                text: "★¡Muerte del más honrado!★",
                star: true,
                crossed: true
            },
            {
                text: "★Rebelión (Cualquiera de Ubers)★",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "bachira",
    name: "Bachira Meguru",

    normal: [
            "Disparo de Volea abeja.",
            "Arcoiris abeja.",
            "¡Lalala!",
            "Intercepción abeja.",
            "Disparo de Rabona.",
            "Regates creativos",
            "Pase mounstroso",
            "Pared mounstro x Sadico (Hiori)",
            "Pared héroe x mounstro (Kunigami)",
            "Pase a máxima potencia",
            "Abeja veloz",
            "Auto Pase Bachira.",
            "Ruleta despertada",
            "Bicicletas de cambio de ritmo.",
            "Doble Duplo extendido.",
            "Ofensiva solitaria.",
            "Mareo con el balón",
            "Disparo de trance",
            "Elevación de Tacón",
            "Finta Sónica.",
            "Ruleta encadenada.",
            "Ofensiva de Cebo (Rin)",
            "Control de abeja.",
            "Cruzado sin ver.",
            "Movimiento fluido.",
            "Disparo abeja desesperada.",
            "Pase preciso.",
            "Pase Inclinado.",
            "Centro de cebo.",
            "¡Vamos a bailar!",
            "Disparo de Práctica",
            "¡Riquísimo! (Lavinho)",
            "Pase curvo en Picado",
            "Pase Vengativo",
            "Nueva elevación",
            "¡Te dejare atrás con una ruleta!",
            "Celebración de Abejita",
        ],

    special: [
            {
                text: "Ginga X Mounstro",
                star: false,
                crossed: true
            },
            {
                text: "Combinación de Genios Geniales (Nagi)",
                star: false,
                crossed: true
            },
            {
                text: "Duo del Barcha de Oro (Otoya)",
                star: false,
                crossed: true
            },
            {
                text: "Doble ataque Bachira (Reo)",
                star: false,
                crossed: true
            },
            {
                text: "Abeja implacable.",
                star: false,
                crossed: true
            },
            {
                text: "Disparo Renacido.",
                star: false,
                crossed: true
            },
            {
                text: "Super Tiro Mounstro Fintero",
                star: false,
                crossed: true
            },
            {
                text: "Hola, Mounstro",
                star: false,
                crossed: true
            },
            {
                text: "★¡Bailemos Mounstro!★",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "isagi",
    name: "Isagi Yoichi",

    normal: [
            "Direct Shot V2",
            "Amague rompecabezas",
            "Back Heel Shot",
            "Cebo previsto",
            "Planeta confiable (Kurona)",
            "Intercepción de piezas",
            "Pase rompecabezas",
            "Lefty Shot",
            "Bloqueo predecible",
            "Dupla del equipo Z (Bachira).",
            "Intercepción rompecabezas V2.",
            "Bicicletas al nacional.",
            "Robo de espalda.",
            "Nuevo rey (Barou)",
            "Destruye Juego (Barou)",
            "Pared Ordinaria (Nanase)",
            "Entrada duo del Bastard (Kaiser)",
            "El fútbol es divertido.",
            "Mierda, Soy sorprendente.",
            "Entrada Adaptativa.",
            "La mejor pieza de gol.",
            "Robo de espalda",
            "Defensa Adaptativa Sexy (Raichi)",
            "¡Este gol es mío! (Rin, Shidou)",
            "Juego de Lógica (Noa)",
            "Destrozando Sueños.",
            "Bloqueo de suerte.",
            "Remate de salto semi perfecto",
            "Tiro Directo Frustrado",
            "Finta Directa",
            "Devorado tu disparo",
            "Frustración agobiadora",
        ],

    special: [
            {
                text: "Disparo de Volea adaptativa",
                star: false,
                crossed: true
            },
            {
                text: "Impacto Kaiser Directo (Kaiser)",
                star: false,
                crossed: true
            },
            {
                text: "Pase rompe imperios",
                star: false,
                crossed: true
            },
            {
                text: "Pieza final ¡Suerte!",
                star: false,
                crossed: true
            },
            {
                text: "Impacto Kaiser Directo",
                star: false,
                crossed: true
            },
            {
                text: "Reto al número 1",
                star: false,
                crossed: true
            },
            {
                text: "Isagi X Barou X Nagi X Chigiri (Barou, Nagi, Chigiri)",
                star: false,
                crossed: true
            },
            {
                text: "Duo del equipo Z (Chigiri)",
                star: false,
                crossed: true
            },
            {
                text: "Duo Sobreviviente (Nagi)",
                star: false,
                crossed: true
            },
            {
                text: "Destronando al Rey (Barou, Nagi)",
                star: false,
                crossed: true
            },
            {
                text: "Cachorro y Policía (Aiku)",
                star: false,
                crossed: true
            },
            {
                text: "Te odio (Ness, Kaiser)",
                star: false,
                crossed: true
            },
            {
                text: "Dupla de oro del Bastard (Hiori)",
                star: false,
                crossed: true
            },
            {
                text: "Disparo Directo Cerrado",
                star: false,
                crossed: true
            },
            {
                text: "Robo de Suerte",
                star: false,
                crossed: true
            },
            {
                text: "Sitio del mejor del mundo",
                star: false,
                crossed: true
            },
            {
                text: "★Double Gun★",
                star: true,
                crossed: true
            },
            {
                text: "★¡¡¡Mátame entonces!!! (Yukimiya)★",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "shidou",
    name: "Ryusei Shidou",

    normal: [
            "Juegos previos",
            "Aceleración Dragón",
            "Picada explosiva",
            "Tiro con efecto invertido",
            "Disparo Explosivo V2",
            "Robó instintivo",
            "Selección Natural",
            "Tacón Shot",
            "Monje y Dragón (Igaguri)",
            "Regate explosivo.",
            "Regate excitante.",
            "Control dragón.",
            "Por fin es mi turno.",
            "Pase en caída.",
            "Disparo Lineal.",
            "Disparo con efecto a alta velocidad.",
            "Destrozó celular.",
            "Remate dragón volador.",
            "Corrida Espectacular.",
            "Intercepción Alada",
            "Taconazo imprevisto",
            "Operación cascanueces",
            "Volea Alada",
            "Abre latas",
        ],

    special: [
            {
                text: "¡Explosión de células!",
                star: false,
                crossed: true
            },
            {
                text: "Duelo de suerte",
                star: false,
                crossed: true
            },
            {
                text: "Que bien se siente estar libre",
                star: false,
                crossed: true
            },
            {
                text: "¿¡Que haces DT de mierda!?",
                star: false,
                crossed: true
            },
            {
                text: "Remate de cabeza dragón perverso (Charles).",
                star: false,
                crossed: true
            },
            {
                text: "Alianza de genios (Rin)",
                star: false,
                crossed: true
            },
            {
                text: "Dragon devorado (Karasu y Barou)",
                star: false,
                crossed: true
            },
            {
                text: "★¡Big Bang Drive!★",
                star: true,
                crossed: true
            },
        ]
},

{
        id: "rin",
        name: "Rin Itoshi",

        normal: [
            "Bloqueo Deslizante.",
            "Rompedor de juego.",
            "Tiro supercurvo.",
            "Regate destructivo",
            "Rompe equilibrio.",
            "Regate impredecible.",
            "Disparo ajustado.",
            "Pared Número 1 y campesino (Nanase).",
            "Pase Backspin.",
            "Entrada asesina.",
            "Regate giratorio.",
            "Tiro Mellizo (Isagi).",
            "Tiro de corner preciso.",
            "Regate Rompedor.",
            "Lucha desenfrenada.",
            "Vengan a matar",
            "Tiro contra 11",
            "Impulso destructivo",
            "Masacre",
            "Mueran",
            "Aniquilar",
            "Embestida asesina",
            "Nuevo Juguete.",
            "Entrada mortífera",
            "Juego asesino",
            "Maestro y alumno (Loki).",
            "Bastardo asesino.",
            "Desagradables.",
            "Apuesta tu vida.",
            "Predecible",
            "Finta superior",
            "Lectura precisa",
            "Pase en picada",
            "Pase acrobático",
            "Disparo despreciable",
            "¡Aún no acaba!",
            "Nuevo nivel",
            "Matchup",
            "Destrozó de mierda",
            "Regate preciso",
            "Destrozó Veloz",
            "Destrozó de Marca",
            "Sorpresa pre ataque",
            "Regate super curvo",
            "Nuevo Remate Curvo",
            "Volea individualista",
            "Remate Otra vez!",
        ],

        special: [
            {
                text: "Disparo suicida rompe límites",
                star: false,
                crossed: true
            },
            {
                text: "Defensa suicida",
                star: false,
                crossed: true
            },
            {
                text: "Destruir.",
                star: false,
                crossed: true
            },
            {
                text: "Frenada de novato",
                star: false,
                crossed: true
            },
            {
                text: "Tiro Pase de Chilena",
                star: false,
                crossed: true
            },
            {
                text: "Duo Egoista (Prince)",
                star: false,
                crossed: true
            },
            {
                text: "Aceleración suicida",
                star: false,
                crossed: true
            },
            {
                text: "Regate suicida",
                star: false,
                crossed: true
            },
            {
                text: "Nuevo rival",
                star: false,
                crossed: true
            },
            {
                text: "Entrada hambrienta (Barou)",
                star: false,
                crossed: true
            },
            {
                text: "Defensa desesperada",
                star: false,
                crossed: true
            },
            {
                text: "Disparo de caza",
                star: false,
                crossed: true
            },
            {
                text: "Destrozo Humillante.",
                star: false,
                crossed: true
            },
            {
                text: "Instintos destructivos.",
                star: false,
                crossed: true
            },
            {
                text: "Maldito Lunatico.",
                star: false,
                crossed: true
            },
            {
                text: "Combinación del top (Aryu)",
                star: false,
                crossed: true
            },
            {
                text: "Emoción Provocada",
                star: false,
                crossed: true
            },
            {
                text: "¡¡Soy el número 1!!",
                star: false,
                crossed: true
            },
            {
                text: "★Flow★",
                star: true,
                crossed: true
            },
            {
                text: "★Vision destruida★",
                star: true,
                crossed: true
            },
        ]
    },

{
    id: "tokimitsu",
    name: "Aoshi Tokimitsu",

    normal: [
            "Robó firme.",
            "Fintas desesperadas.",
            "Remate herbívoro.",
            "Pase herbívoro.",
            "Retención firme.",
            "Pared de estamina.",
            "Entrada a máxima potencia.",
            "Bloqueo a potencia maxima",
        ],

    special: [
            {
                text: "Presencia Herbívora.",
                star: false,
                crossed: true
            },
            {
                text: "Reposición Herbívoro.",
                star: false,
                crossed: true
            },
            {
                text: "★ Asfixia de Proa quebradora.★",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "yukimiya",
    name: "Kenyu Yukimiya",

    normal: [
            "Regate Callejero V1.",
            "Disparo Callejero giroscopio.",
            "Robó rápido.",
            "Cebo depredador.",
            "Bloqueo en el Lodo.",
            "Regate callejero V2.",
            "Regate callejero V3.",
            "Disparo súper rotatorio.",
            "Avance giroscopio",
            "Regate estocada.",
            "Pase estocada.",
            "Perforación interna.",
            "Duelo Pacífico.",
            "Quietud y Aceleración",
            "Pase Opuesto",
            "Aceleración en Estocada",
            "La Boba",
        ],

    special: [
            {
                text: "Estocada Espada.",
                star: false,
                crossed: true
            },
            {
                text: "El apóstol de la victoria.",
                star: false,
                crossed: true
            },
            {
                text: "Combinacion del Bastard (Isagi)",
                star: false,
                crossed: true
            },
            {
                text: "Top 6 y Top 5 (Nagi)",
                star: false,
                crossed: true
            },
            {
                text: "Rafaga de espadas en espiral",
                star: false,
                crossed: true
            },
            {
                text: "Ataque Explosivo Combinado (Zantetsu)",
                star: false,
                crossed: true
            },
            {
                text: "★Carrera contra reloj★",
                star: true,
                crossed: true
            },
            {
                text: "★¡¡¡Mátame entonces!!! (Isagi)★",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "naruhaya",
    name: "Asahi Naruhaya",

    normal: [
            "Robó de espalda.",
            "Intercepción Inesperada.",
            "Bloqueo Última medida.",
            "Pase superviviente.",
            "Pared Lacayo-Rey (Barou)",
            "Robó Manecilla.",
            "Entrada predestinada.",
            "Pase cebo.",
            "Marcaje del destino.",
            "Control mecánico.",
            "Juego Engranaje",
            "Duelo de ego.",
            "Presión Mecánica.",
            "Persecución Engranaje.",
            "Esa jugada les hundirá.",
            "Cada Punto Estudiado.",
            "Arrastrar al suelo.",
            "Recuperación Tranquila.",
            "Intercepción Manecilla.",
            "Ajuste de Táctica.",
        ],

    special: [
            {
                text: "Presencia Escalofriante.",
                star: false,
                crossed: true
            },
            {
                text: "★Disparo Última esperanzas★",
                star: true,
                crossed: true
            },
            {
                text: "Ataque Bastión Francés (Cualquier francés)",
                star: false,
                crossed: true
            },
            {
                text: "Disparo Manecilla",
                star: false,
                crossed: true
            },
            {
                text: "Super pase cebo",
                star: false,
                crossed: true
            },
            {
                text: "Obedece tu destino",
                star: false,
                crossed: true
            },
            {
                text: "Ataque Nueva Francia (Loki, Charles)",
                star: false,
                crossed: true
            },
            {
                text: "No les damos ni un respiro (Charles).",
                star: false,
                crossed: true
            },
            {
                text: "Loco y arrogante (Loki)",
                star: false,
                crossed: true
            },
            {
                text: "★Cambio de aptitud★",
                star: true,
                crossed: true
            },
            {
                text: "★Bonjour★",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "hugo",
    name: "Hugo Vivian",

    normal: [
        "Robó Manecilla.",
        "Entrada predestinada.",
        "Pase cebo.",
        "Marcaje del destino.",
        "Control mecánico.",
        "Juego Engranaje.",
        "Duelo de ego.",
        "Presión Mecánica.",
        "Persecución Engranaje.",
        "Esa jugada les hundirá.",
        "Cada Punto Estudiado.",
        "Arrastrar al suelo."
    ],

    special: [
        {
            text: "Ataque Bastión Francés (Cualquier francés.).",
            star: false
        },
        {
            text: "Disparo Manecilla.",
            star: false
        },
        {
            text: "Super pase cebo.",
            star: false
        },
        {
            text: "Ataque Nueva Francia (Loki, Charles).",
            star: false
        },
        {
            text: "No les damos ni un respiro (Charles).",
            star: false
        },
        {
            text: "Loco y arrogante (Loki).",
            star: false
        },
        {
            text: "Cambio de aptitud.",
            star: true
        },
        {
            text: "Bonjour.",
            star: true
        }
    ]
},

{
    id: "hiiragi",
    name: "Reiji Hiiragi",

    normal: [
            "Regate leído.",
            "Intercepción Tarot.",
            "Control de lectura.",
            "Regate imitado.",
            "Pase sin reacción.",
            "Ofensiva Critica (Nikko).",
            "Juega Lentes (Zantetsu)",
        ],

    special: [
            {
                text: "Disparo de lectura del tarot.",
                star: false,
                crossed: true
            },
            {
                text: "Tridente de robos (Nikko, Zantetsu)",
                star: false,
                crossed: true
            },
            {
                text: "★Lectura de tarot★",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "noa",
    name: "Noel Noa",

    normal: [
            "Enganche Cyborg.",
            "Regate robot V1.",
            "Regate Robot V2.",
            "Entrada Lógica.",
            "Bloqueo Lógico.",
            "Intercepción Cyborg.",
            "Control robótico.",
            "Marcaje Cyborg.",
            "Última oportunidad (Igaguri).",
            "Juego desatado.",
            "Finta robótica.",
            "Presencia abrumante.",
            "Juego de Lógica (Isagi).",
            "Pásame el balón (Ness).",
            "Marcaje lógico.",
            "Piensa de forma Lógica.",
            "Pase de Cabeza",
            "Matchup",
        ],

    special: [
            {
                text: "Pared Maestro-Alumno (Kaiser/Isagi)",
                star: false,
                crossed: true
            },
            {
                text: "Duo de bastardos (Kaiser)",
                star: false,
                crossed: true
            },
            {
                text: "Invencible Remate de Nivel Mundial",
                star: false,
                crossed: true
            },
            {
                text: "Pequeña Apuesta",
                star: false,
                crossed: true
            },
            {
                text: "Rapidos y Precisos movimientos lógicos",
                star: false,
                crossed: true
            },
            {
                text: "Lectura Lógica",
                star: false,
                crossed: true
            },
            {
                text: "Caño del Mejor",
                star: false,
                crossed: true
            },
            {
                text: "¿¡Que exige tu ego!?",
                star: false,
                crossed: true
            },
            {
                text: "★El mejor del mundo★",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "karasu",
    name: "Tabito Karasu",

    normal: [
            "Entrada mediocre.",
            "Regate del cuervo.",
            "Marcaje sonso.",
            "Retención del cuervo.",
            "Cabeceó del cuervo.",
            "Disparo Villano.",
            "Ataque del 3ro y el 4to (Otoya).",
            "Antiguo juego de Japón (Otoya, Chigiri).",
            "Fijado mediocre.",
            "Empuje mediocre.",
            "Juego de manos sigiloso.",
            "Picada bien adentro.",
            "Ataque al mediocre.",
            "Dirección de Orquesta",
            "Nuevo Sistema Ofensivo",
            "Ataque Ampliado",
        ],

    special: [
            {
                text: "Pared del 3ero y 4to (Otoya).",
                star: false,
                crossed: true
            },
            {
                text: "Caida del Rey Demonio (Isagi)",
                star: false,
                crossed: true
            },
            {
                text: "Bloqueo Predictivo.",
                star: false,
                crossed: true
            },
            {
                text: "Tridente Selectivo",
                star: false,
                crossed: true
            },
            {
                text: "Disparo de análisis Frío.",
                star: false,
                crossed: true
            },
            {
                text: "Nuevo juego de Japón (Otoya Hiori).",
                star: false,
                crossed: true
            },
            {
                text: "Dragon devorado (Shidou y Barou).",
                star: false,
                crossed: true
            },
            {
                text: "Disparo Sadico (Hiori).",
                star: false,
                crossed: true
            },
            {
                text: "★Tridente de robos (Himizu, Otoya).★",
                star: true,
                crossed: true
            },
            {
                text: "★Intercepción mediocre.★",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "fukaku",
    name: "Gen Fukaku",

    normal: [
            "Intento de bloqueo.",
            "Reacción prematura.",
            "Lectura de tiro.",
        ],

    special: [
            {
                text: "Suplente de cobre.",
                star: false,
                crossed: true
            },
            {
                text: "★Bloqueo definitivo.★",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "silva",
    name: "Dada Silva",

    normal: [
            "Cabezazo Tanque.",
            "Control pesado.",
            "Pase súper pesado.",
            "Intimidación Pesada.",
            "Freno Pesado.",
            "Intercepción Pesada.",
            "Ofensiva Pesada.",
        ],

    special: [
            {
                text: "Entrada Mundial (Luna, Loki, Blake, Pablo).",
                star: false,
                crossed: true
            },
            {
                text: "Cabezazo Peso Pesado",
                star: false,
                crossed: true
            },
            {
                text: "★¿¡¡¡Enserio está es la tierra del sumo!!!?★",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "blake",
    name: "Adam Blake",

    normal: [
            "Control Ingles.",
            "Pase rápido.",
            "Instinto Mujeriego.",
            "Entrada del Mujeriego.",
            "Disparo de carga.",
            "Regate de alta resistencia.",
            "Duo Tierno Mujeriego (Cavazos).",
        ],

    special: [
            {
                text: "Entrada Mundial (Luna, Loki, Silva, Pablo).",
                star: false,
                crossed: true
            },
            {
                text: "Fuck You.",
                star: false,
                crossed: true
            },
            {
                text: "★Disparo del goleador mujeriego★",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "cavazos",
    name: "Pablo Cavazos",

    normal: [
            "Regate tierno.",
            "Entrada deslizante.",
            "Intercepción baja.",
            "Juego de clase mundial.",
            "Disparo Tierno.",
            "Pase de Tacón arcoiris.",
            "Pase Arcoiris.",
            "Análisis Arcoiris.",
            "Duo Tierno Mujeriego (Blake).",
            "Tacón arcoiris.",
            "Tierno Control.",
        ],

    special: [
            {
                text: "Entrada Mundial (Luna, Loki, Silva, Cavazos).",
                star: false,
                crossed: true
            },
            {
                text: "★Super tiro libre mundial★",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "onazi",
    name: "Innocent Onazi",

    normal: [
            "Disparo Onazi.",
            "Control Nigeriano.",
            "Pase acrobático.",
            "Disparo Primitivo.",
            "¡Buenas (X) Somos (X)!",
            "Pase de tacón.",
            "Bloqueo facial Onazi.",
            "Intercepción Primitiva.",
            "Tiro Onazi v2.",
            "Regate Nigeriano.",
            "Ataque Zigzag.",
            "Volea Nigeriana.",
            "Regate Onazi.",
            "Marcaje nigeriano.",
            "Luz de esperanza.",
        ],

    special: [
            {
                text: "Futbol familiar (Kuso, Oboabona, Bello).",
                star: false,
                crossed: true
            },
            {
                text: "Pared Hermano mayor- Hermano menor.",
                star: false,
                crossed: true
            },
            {
                text: "Mellizo Primitivo (Ochado).",
                star: false,
                crossed: true
            },
            {
                text: "Vulture Shot",
                star: false,
                crossed: true
            },
            {
                text: "Potente Ataque Nigeriano",
                star: false,
                crossed: true
            },
            {
                text: "Nuevo Ego",
                star: false,
                crossed: true
            },
            {
                text: "Presa Vuelta Cazador",
                star: false,
                crossed: true
            },
            {
                text: "★Disparo del cazador primitivo.★",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "agi",
    name: "Agi",

    normal: [
            "Control medicinal.",
            "Recepción médica.",
            "Enfermedad incurable.",
            "Diagnóstico Médico.",
            "Tratamiento.",
            "Lectura médica.",
            "Juego Inglés.",
            "Lectura crítica.",
            "Disparo medicinal.",
            "Pase de Pecho",
            "Recepción Corporal",
            "Recepción del Cero al Uno.",
            "Marcaje al As",
        ],

    special: [
            {
                text: "Super pase acrobático.",
                star: false,
                crossed: true
            },
            {
                text: "Aun no voy a rematar",
                star: false,
                crossed: true
            },
            {
                text: "Regate Evolución",
                star: false,
                crossed: true
            },
            {
                text: "Fijado de Cebo",
                star: false,
                crossed: true
            },
            {
                text: "★Rebelion Medica.★",
                star: true,
                crossed: true
            },
        ]
},

{
    id: "kuso",
    name: "Godwin Kuso",

    normal: [
        "Regate Técnico.",
        "Disparo del más fuerte.",
        "Pase preciso.",
        "¡Buenas (X) Somos (X)!",
        "Movimientos Tecnicos.",
        "Cortando conexión.",
        "Enemigo Molesto (Oboabona)."
    ],

    special: [
        {
            text: "Pase rompelímites.",
            star: true
        },
        {
            text: "Ataque Técnico Nigeriano.",
            star: false
        },
        {
            text: "Futbol Familiar (Onazi, Oboabona, Bello).",
            star: false
        }
    ]
},

{
    id: "iglesias",
    name: "Bunny Iglesias",

    normal: [
        "Recepción Culé.",
        "Pase Cataluña.",
        "Bloqueo Deslizante.",
        "Intercepción conejito."
    ],

    special: [
        {
            text: "Volea del conejo.",
            star: true
        }
    ]
},

{
    id: "oboabona",
    name: "Oboabona",

    normal: [
        "Enemigo Molesto (Kuso).",
        "Entrada Nigeriana.",
        "Marcaje Nigeriano.",
        "Cabezazo Torre de Nigeria.",
        "Frenético Duelo nigeriano.",
        "Espeluznante bloqueo nigeriano."
    ],

    special: [
        {
            text: "¡¡Conmigo aquí abajo tendrán un muro viviente!!",
            star: true
        },
        {
            text: "Futbol familiar (Onazi, Bello, Kuso).",
            star: false
        }
    ]
},

{
    id: "rivaul",
    name: "Rivaul",

    normal: [
        "Defensa Submarino a alta velocidad.",
        "Giro de Rivaul.",
        "Regate Asesino.",
        "Pase PintPoint.",
        "Pase Halcón dorado.",
        "Nuevo Duo de oro (Tsubasa).",
        "Intercepción halcón aéreo.",
        "Chilena sin control.",
        "Tiro Halcón Dorado.",
        "Intercepción Chilena del halcón.",
        "Cabezazo Aéreo Arrollador.",
        "Codazo asesino."
    ],

    special: [
        {
            text: "N.R.S (Natureza, Santana).",
            star: false
        },
        {
            text: "Tiro Halcón Dorado",
            star: true
        },
        {
            text: "SkyHawk Shot.",
            star: false
        },
        {
            text: "Tiro de Zurda Victoriosa.",
            star: false
        },
        {
            text: "Contraremate aéreo a alta velocidad (Schneider).",
            star: false
        },
        {
            text: "Pase de tacón Técnico.",
            star: false
        },
        {
            text: "Tiro del Halcón Cruzado (Tsubasa).",
            star: false
        },
        {
            text: "Defensa Submarino cazadora.",
            star: false
        },
        {
            text: "Pase Abdominal.",
            star: false
        },
        {
            text: "Full Metal Phantom de Volea aérea (Santana, Natureza)",
            star: true
        }
    ]
},

{
    id: "okuhito",
    name: "Okuhito Lemon",

    normal: [
        "Blocaje Z.",
        "Determinado portero del Z.",
        "Lectura del equipo Z."
    ],

    special: [
        {
            text: "Salvada decisiva",
            star: true
        },
        {
            text: "Bloqueo arriesgado.",
            star: false
        }
    ]
},

{
    id: "bello",
    name: "Bello",

    normal: [
        "Pelota super alta.",
        "Regate nigeriano.",
        "Alocado juego nigeriano.",
        "Carrera al Acecho.",
        "Pase nigeriano.",
        "Control nigeriano."
    ],

    special: [
        {
            text: "Futbol Familiar (Onazi, Kuso, Oboabona).",
            star: false
        },
        {
            text: "Regate Nuevo Estilo",
            star: true
        }
    ]
},

{
    id: "aiki_himizu",
    name: "Aiki Himizu",

    normal: [
        "Persecución mentirosa.",
        "Finta mentirosa.",
        "No caigo ante tus engaños.",
        "Veo tu movimiento a metros de distancia.",
        "Finta de serpiente.",
        "Ataque de serpiente.",
        "Defensa de serpiente.",
        "Juego de mentiras.",
        "Mareo mentiroso."
    ],

    special: [
        {
            text: "¡Soy el dios de las mentiras!",
            star: true
        },
        {
            text: "Tridente de Robos (Karasu, Otoya).",
            star: true
        },
        {
            text: "Ataque Mentiroso.",
            star: false
        }
    ]
},

{
    id: "zantetsu",
    name: "Zantetsu Tsurugi",

    normal: [
        "Juega Lentes (Reiji).",
        "Paredes doble Jet (Chigiri).",
        "Duo del equipo V (Zantetsu).",
        "Pared Jet de Muerte (Zantetsu).",
        "Aceleración Jet.",
        "Bloqueo Jet.",
        "Disparo de Jet.",
        "Disparo Curvo Jet.",
        "Regate Jet.",
        "Pase Jet.",
        "Ataque Jet.",
        "Movimientos Sónicos.",
        "Jugada Super Sónica.",
        "Movimiento Flácido.",
        "No me comparen con ese juego pauperrimo."
    ],

    special: [
        {
            text: "Tridente de robos (Nikko, Zantetsu).",
            star: false
        },
        {
            text: "Disparo de finta doble Jet. (Chigiri).",
            star: false
        },
        {
            text: "Disparo de Parkour (Nagi).",
            star: false
        },
        {
            text: "Ofensiva a súper Velocidad.",
            star: false
        },
        {
            text: "Super Jet al ataque",
            star: true
        }
    ]
},

{
    id: "kira",
    name: "Ryosuke Kira",

    normal: [
        "Control Promesa.",
        "Avance devastador.",
        "Motivación aliada.",
        "Celebración Victoriosa.",
        "Regate Arrasador.",
        "Pase Trasero.",
        "Duelo Forzado.",
        "Retención Forzada.",
        "Intercepción Forzada.",
        "Marcaje en duo (Nagi)"
    ],

    special: [
        {
            text: "Bloqueo Enojo Facial.",
            star: false
        },
        {
            text: "Dupla vengativa (Nagi)",
            star: false
        },
        {
            text: "Dupla ideal (Shinro)",
            star: false
        },
        {
            text: "Remate Rompedor de sueños",
            star: true
        }
    ]
},

{
    id: "christiansen",
    name: "Christiansen",

    normal: [
        "Tiro de Arco",
        "Finta de regate rápida",
        "Intercepción de cambio",
        "Disparo Bala",
        "Pase Cruzado",
        "Entrada Notoria (Haas)",
        "Carrera Notoria",
        "Cruzado Notorio"
    ],

    special: [
        {
            text: "Duo Notorio",
            star: false
        },
        {
            text: "Golpe Notorio",
            star: false
        },
        {
            text: "S.R.L Cross",
            star: true
        }
    ]
},

{
    id: "diago",
    name: "Diago Rossi",

    normal: [
        "Giant Crash",
        "Regate de alta potencia",
        "Entrada Gigante",
        "Potente Gigante",
        "Tiro Potente",
        "Despeje Potente"
    ],

    special: [
        {
            text: "Guardian Gigante",
            star: true
        },
        {
            text: "Despeje Gigante",
            star: false
        }
    ]
},

{
    id: "fernando",
    name: "Fernando Gardel",

    normal: [
        "Blocaje a una mano",
        "Intimidación analítica",
        "Atajada Analítica",
        "Preparación precisa",
        "Confianza precisa"
    ],

    special: [
        {
            text: "Blocaje Optimo",
            star: false
        },
        {
            text: "Double-Arm Punch",
            star: true
        }
    ]
},

{
    id: "gonzales",
    name: "Górdoba Gonzales",

    normal: [
        "Entrada Intensa",
        "Dump Truck Tackle",
        "Intercepción Fuerte",
        "Motivación de Gonzáles"
    ],

    special: [
        {
            text: "Gonzales Block",
            star: false
        },
        {
            text: "Regate Camión",
            star: true
        },
        {
            text: "Embestida de Gonzales",
            star: false
        }
    ]
},

{
    id: "grandios",
    name: "Grandios",

    normal: [
        "Pases rápidos de trabajo duro",
        "Intercepción de Pie Deslizante",
        "Ruler Pass",
        "Espléndido deslizamiento",
        "Control español",
        "¡Anímate!"
    ],

    special: [
        {
            text: "Tiro Mellizo Clásico (Bueno)",
            star: true
        },
        {
            text: "Triple Paso",
            star: false
        },
        {
            text: "Insight Intercept",
            star: false
        },
        {
            text: "Defensa Divisoria",
            star: false
        }
    ]
},

{
    id: "hugo",
    name: "Jean Baptiste Hugo",

    normal: [
        "Bloqueo a una mano",
        "Martillazo",
        "¿¡Eso es todo!?",
        "Arranque Parisino",
        "Preparación Parisina"
    ],

    special: [
        {
            text: "Martillo Parisino",
            star: false
        },
        {
            text: "Defensa Arco de Triunfo",
            star: true
        }
    ]
},

{
    id: "hidalgo",
    name: "Just Hidalgo",

    normal: [
        "Intercepción sigilosa",
        "Steel Knie Lock",
        "Regate a alta velocidad",
        "Análisis de Hidalgo"
    ],

    special: [
        {
            text: "Disparo de Volea silenciosa",
            star: true
        },
        {
            text: "Arranque sigiloso",
            star: false
        },
        {
            text: "Carrera sigilosa",
            star: false
        }
    ]
},

{
    id: "futsal-combi",
    name: "La Futsal Combi",

    normal: [
        "Combinación Futsal",
        "Toe Kick Shot",
        "Ataque rápido",
        "Remate en persecución",
        "Pase Pivot"
    ],

    special: [
        {
            text: "Combinación Futsal",
            star: true
        },
        {
            text: "Danza solitaria",
            star: false
        },
        {
            text: "Regate de Cangrejo",
            star: false
        },
        {
            text: "Combinación en persecución",
            star: false
        }
    ]
},

{
    id: "konsawatt",
    name: "Los hermanos Konsawatt",

    normal: [
        "Remate aéreo giratorio",
        "Shuffle Pass",
        "Regate de gato",
        "Bloqueo Sepak Takrav",
        "Chilena Triple",
        "Intercepción Konsawatt",
        "Jugglin Dribble",
        "Remate de Tijeras"
    ],

    special: [
        {
            text: "Trio Konsawatt",
            star: true
        },
        {
            text: "Cañon Cohete",
            star: false
        },
        {
            text: "Ataque elefante de guerra",
            star: false
        }
    ]
},

{
    id: "raymar",
    name: "Raymar",

    normal: [
        "Manejo con estilo",
        "Paredes técnicas a alta velocidad",
        "Engaño con estilo",
        "Intercepción de cambio",
        "Entrada Veloz",
        "Pase Pinpoint",
        "Finta Zigzag"
    ],

    special: [
        {
            text: "Rapido Disparo de caño",
            star: true
        },
        {
            text: "Disparo técnico con finta",
            star: false
        },
        {
            text: "Finta estilosa",
            star: false
        }
    ]
},

{
    id: "valtes",
    name: "Valtes",

    normal: [
        "Blocaje de Cataluña",
        "Blocaje en línea",
        "Pase de Cataluña",
        "¡Que me dé en algún sitio!",
        "Preparación en linea",
        "Achique final",
        "Clever Catch"
    ],

    special: [
        {
            text: "Captura línea Final",
            star: true
        },
        {
            text: "Poderosa atajada divina",
            star: false
        },
        {
            text: "Captura Voladora",
            star: false
        },
        {
            text: "¿Eso es todo?",
            star: false
        }
    ]
},
    

{
    id: "teddy-knight",
    name: "Teddy Knight",

    normal: [
        "Recorte V1",
        "Inicio de enfrentamiento",
        "Pase marioneta",
        "Recorte V2",
        "Sacrificio por el equipo",
        "Remate curvo marioneta",
        "Blocaje de equipo cerrado",
        "Entrada marioneta",
        "Bloqueo marioneta",
        "Regate Punzante",
        "Dupla de Oro Inglesa (Lockheart)",
        "Los voy a matar a todos",
        "Regate Intocable",
        "Choque Helado",
        "Bicicletas Marioneta",
        "Regate ángulos rectos",
        "Estocada Directa",
        "Del uno al infinito",
        "Mi mejor Marioneta (Fox)",
        "Estás arruinando todo (Agi)",
    ],

    special: [
        {
            text: "Regate super estocada",
            star: false,
            crossed: true
        },
        {
            text: "Defensa duo ingles (LockHeart)",
            star: false,
            crossed: true
        },
        {
            text: "Regate Super Ángulo Recto",
            star: false,
            crossed: true
        },
        {
            text: "Pase Marioneta sin Ego",
            star: false,
            crossed: true
        },
        {
            text: "Soy una Marioneta",
            star: false,
            crossed: true
        },
        {
            text: "Remate Espada",
            star: false,
            crossed: true
        },
        {
            text: "Pase Acrobático",
            star: false,
            crossed: true
        },
        {
            text: "★Infinito de Inglaterra★",
            star: true,
            crossed: true
        },
    ]
},

{
        id: "aiden",
        name: "Aiden Froste",

        normal: [
            "Remate cazaosos",
            "Regate Aurora",
            "Presentación del delantero estrella",
            "¡Apartaos de mi camino!",
            "Apoyo bestial",
            "Intercepción egoísta",
            "Rivalidad del Raimon (Kevin)",
            "Caza osos x Princesa (Bunny)",
            "Es mi turno",
            "Juego egoísta",
            "Choque desequilibrante",
            "Intercepción del cazador osos",
            "Ese balón es mío",
            "Aparición del cazador",
            "Chat congelando",
            "Balón galgo"
        ],

        special: [
            {
                text: "Frente frío (Shawn)",
                star: false,
                crossed: true
            },
            {
                text: "Hermanos Froste (Shawn)",
                star: false,
                crossed: true
            },
            {
                text: "Ventisca Guiverno (Kevin)",
                star: false,
                crossed: true
            },
            {
                text: "Cazador de osos",
                star: false,
                crossed: true
            },
            {
                text: "Verdadero Vendaval Eterno",
                star: false,
                crossed: true
            },
            {
                text: "Embestida Asesina",
                star: false,
                crossed: true
            },
            {
                text: "Tiro mata osos",
                star: false,
                crossed: true
            },
            {
                text: "Intimidación del cazaosos",
                star: false,
                crossed: true
            },
            {
                text: "Tridente del Alpino (Shawn y Kevin)",
                star: false,
                crossed: true
            },
            {
                text: "Ventisca Triple (Shawn y Bunny)",
                star: false,
                crossed: true
            },
            {
                text: "Lanza nórdica(Shawn)",
                star: true,
                crossed: true
            },
            {
                text: "Cruz del infierno heráldico",
                star: true,
                crossed: true
            }
        ]
    },

    {
        id: "paolo",
        name: "Paolo Bianchi",

        normal: [
            "Recorte Italiano",
            "Cambio de Estrategia",
            "Descenso Meteoro",
            "Toque solitario",
            "¡No Frenarán mí Tiro!",
            "Control Napolitano",
            "Asalto a Cartago",
            "Memento morí , Memento viviré",
            "Aut Viam Inveniam Aut faciam"
        ],

        special: [
            {
                text: "Il Vero Saltarello",
                star: false,
                crossed: true
            },
            {
                text: "Tarantela defensiva",
                star: false,
                crossed: true
            },
            {
                text: "Regate de Fútbol Mundial",
                star: false,
                crossed: true
            },
            {
                text: "Disparo Meteoro Blanco",
                star: false,
                crossed: true
            },
            {
                text: "¡Soy Paolo Bianchi , el Meteoro Blanco Italiano",
                star: true,
                crossed: true
            },
            {
                text: "Despliegue del Meteoro Blanco",
                star: true,
                crossed: true
            },
            {
                text: "Contrataaque Catenaccio",
                star: true,
                crossed: true
            }
        ]
    },

    {
        id: "markevans",
        name: "Mark Evans",

        normal: [
            "Mano celestial",
            "Mano mágica",
            "Despeje de fuego",
            "Despeje explosivo",
            "Reacción al último segundo",
            "Robo Testarudo",
            "Remate desesperado",
            "Mano Celestial Doble",
            "Pase de la determinación",
            "Despeje determinado",
            "¡Aún podemos!",
            "¡Mía, la tengo!",
            "¡No me importa el riesgo!",
            "¡Lo derrotaremos!",
            "¡Ay ay, mi cara!",
            "Lágrimas de determinación"
        ],

        special: [
            {
                text: "Súper puño Invencible",
                star: false,
                crossed: true
            },
            {
                text: "Puño celestial",
                star: false,
                crossed: true
            },
            {
                text: "Puño de furia",
                star: false,
                crossed: true
            },
            {
                text: "Megamanos mágicas",
                star: false,
                crossed: true
            },
            {
                text: "Parada celestial",
                star: false,
                crossed: true
            },
            {
                text: "Mano Omega",
                star: false,
                crossed: true
            },
            {
                text: "Cabezazo Gigatón",
                star: false,
                crossed: true
            },
            {
                text: "Mano divina",
                star: false,
                crossed: true
            },
            {
                text: "Mágico gigante Grandius",
                star: false,
                crossed: true
            },
            {
                text: "Mano de diamante",
                star: false,
                crossed: true
            },
            {
                text: "Mano Gigante Grandius",
                star: true,
                crossed: true
            }
        ]
    },

    {
        id: "jude",
        name: "Jude Sharp",

        normal: [
            "Remate Combinado (Erik)",
            "Pingüino Emperador N°2 (Axel y Erik)",
            "Intercepción Analítica",
            "Regate Imperial",
            "Elevada del Emperador",
            "Remate combinado (Axel)",
            "Quebra Defensa",
            "Presentación Real",
            "Superioridad del Emperador",
            "No seas tonto"
        ],

        special: [
            {
                text: "Hasta la vista",
                star: false,
                crossed: true
            },
            {
                text: "Tornado oscuro",
                star: false,
                crossed: true
            },
            {
                text: "Zona mortal",
                star: false,
                crossed: true
            },
            {
                text: "Frustración del Emperador",
                star: false,
                crossed: true
            },
            {
                text: "Primera Leyenda (Axel)",
                star: false,
                crossed: true
            },
            {
                text: "Chilena de pingüino",
                star: false,
                crossed: true
            },
            {
                text: "Triángulo letal triturador (Eliot y Caleb)",
                star: false,
                crossed: true
            },
            {
                text: "Tridente legendario del Raimon (Axel y Mark)",
                star: false,
                crossed: true
            },
            {
                text: "Ruptura relámpago CG (Mark y Axel)",
                star: true,
                crossed: true
            }
        ]
    },

    {
        id: "archer",
        name: "Archer Hawkins",

        normal: [
            "Remate del halcón",
            "Flecha huracán",
            "Envío del halcón",
            "Amague accidental del novato",
            "Tiro del Hawkins"
        ],

        special: [
            {
                text: "Bloqueo del vacío",
                star: false,
                crossed: true
            },
            {
                text: "Halcón x Tigre (Austin)",
                star: false,
                crossed: true
            },
            {
                text: "Capitán x Ex pandillero (Mark)",
                star: false,
                crossed: true
            },
            {
                text: "Intercepción facial de rebote",
                star: false,
                crossed: true
            },
            {
                text: "Despeje del halcón",
                star: false,
                crossed: true
            },
            {
                text: "Despertar futbolístico de Archer Hawkins",
                star: true,
                crossed: true
            }
        ]
    },

    {
        id: "axel",
        name: "Axel Blaze",

        normal: [
            "Tornado de fuego terrestre",
            "Llama en ascendencia",
            "Entrada de llamas",
            "Sombrero que quema",
            "Robo rápido",
            "Remate combinado de fuego (Jude)",
            "Barrida del delantero de fuego",
            "Rompe bloqueos",
            "Súper relámpago (Mark)",
            "Fuego Olímpico",
            "Finta Llameante",
            "Tacón de Fuego",
            "Círculo en llamas"
        ],

        special: [
            {
                text: "Entrada del 10",
                star: false,
                crossed: true
            },
            {
                text: "Regate ígneo",
                star: false,
                crossed: true
            },
            {
                text: "Tormenta de fuego",
                star: false,
                crossed: true
            },
            {
                text: "Helice Dinamita",
                star: false,
                crossed: true
            },
            {
                text: "Fuego máximo",
                star: false,
                crossed: true
            },
            {
                text: "Tempestad del Fuego Explosivo",
                star: false,
                crossed: true
            },
            {
                text: "Cortafuegos",
                star: false,
                crossed: true
            },
            {
                text: "Torbellino de fuego",
                star: false,
                crossed: true
            },
            {
                text: "Último recurso",
                star: true,
                crossed: true
            }
        ]
    },

    {
        id: "gabriel",
        name: "Gabriel García",

        normal: [
            "Quite Deslizante",
            "Pase de Quite",
            "Doble Escudo del Raimon (JP)",
            "Emboscada RG (Ricardo)",
            "Entrada Doble (Ricardo)",
            "Fervor Inquebrantable",
            "Jungla profunda",
            "Pasos de neblina"
        ],

        special: [
            {
                text: "Quite de Orleans",
                star: false,
                crossed: true
            },
            {
                text: "Entrada con contraataque",
                star: false,
                crossed: true
            },
            {
                text: "Guia Divina",
                star: false,
                crossed: true
            },
            {
                text: "Niebla Mística",
                star: false,
                crossed: true
            },
            {
                text: "EG Guerra Brunilda",
                star: false,
                crossed: true
            },
            {
                text: "Cruz del Sur",
                star: false,
                crossed: true
            },
            {
                text: "Neblina cazadora (Aito)",
                star: false,
                crossed: true
            },
            {
                text: "Estandarte de Valquiria",
                star: true,
                crossed: true
            }
        ]
    },

    {
        id: "zanark",
        name: "Zanark Avalonic",

        normal: [
            "Coz 3",
            "Corte Mágico",
            "Superelástico",
            "Embestida del Todopoderoso",
            "Tiro Amasado",
            "Remolino Ígneo",
            "Regate brusco"
        ],

        special: [
            {
                text: "Remate poderoso",
                star: false,
                crossed: true
            },
            {
                text: "¡Quítate que paso!",
                star: false,
                crossed: true
            },
            {
                text: "Principe del Plano Astral Zodíaco",
                star: false,
                crossed: true
            },
            {
                text: "Muy divertido, sois muy divertidos",
                star: false,
                crossed: true
            },
            {
                text: "Arremetida Zodiacal",
                star: false,
                crossed: true
            },
            {
                text: "Caida Planetaria",
                star: false,
                crossed: true
            },
            {
                text: "Miximax trans Huracán Z",
                star: false,
                crossed: true
            },
            {
                text: "Soy Todopoderoso Ultra",
                star: true,
                crossed: true
            }
        ]
    },

    {
        id: "tezcat",
        name: "Tezcat",

        normal: [
            "Salto dimensional",
            "Mírame mírame",
            "Adelante, me aburrí",
            "Pizpaz",
            "El Ojo del Huracán",
            "Demasiado Lento",
            "Manifestación Oscura",
            "¿Eres Digno de Enfrentarnos?",
            "¿Puedes o no Puedes?",
            "Esto, Esto es Divertido",
            "Confrontación Redimida",
            "Giro Oscuro",
            "Paso Oscuro",
            "Duo Angel x Oscuridad",
            "La Aurora (Byron)"
        ],

        special: [
            {
                text: "Señor Oscuro, Azote Negro",
                star: false,
                crossed: true
            },
            {
                text: "Zero Magnus (Bai Long)",
                star: false,
                crossed: true
            },
            {
                text: "Defensa de los mejores (Bai Long)",
                star: false,
                crossed: true
            },
            {
                text: "Balon guiado",
                star: false,
                crossed: true
            },
            {
                text: "Hacha del Azote Negro",
                star: true,
                crossed: true
            },
            {
                text: "Oscuridad Absoluta",
                star: true,
                crossed: true
            }
        ]
    },

    {
        id: "njord",
        name: "Njord Snio",

        normal: [
            "Avalancha Helada",
            "Sentado y Cooperando",
            "Skateboarding the Ice",
            "Redirección Helada",
            "Ice Dribbling",
            "Intercepción Helada",
            "Resbalón de Hielo",
            "Camino de Hielo",
            "Tiro Sobre Marca"
        ],

        special: [
            {
                text: "Regate feroz",
                star: false,
                crossed: true
            },
            {
                text: "Ventisca Eterna",
                star: false,
                crossed: true
            },
            {
                text: "Chione, reina de la nieve",
                star: false,
                crossed: true
            },
            {
                text: "Estampida en línea (2 más)",
                star: false,
                crossed: true
            },
            {
                text: "Aullido de lobo",
                star: false,
                crossed: true
            },
            {
                text: "Ángel de nieve",
                star: false,
                crossed: true
            },
            {
                text: "Lanza de carámbanos",
                star: true,
                crossed: true
            }
        ]
    },
    {
        id: "ricardo",
        name: "Ricardo Di Rigo",

        normal: [
            "Visto y no visto",
            "Clave de sol",
            "Virtuoso",
            "Entrada doble (Gabriel)",
            "Volea de la desesperanza",
            "Pasos aéreos",
            "Intercepción del contragolpe",
            "Cambio de compás",
            "Emboscada RG (Gabriel)",
            "Doble Sincopa",
            "Salto Cromático"
        ],

        special: [
            {
                text: "Nota fantasma",
                star: false,
                crossed: true
            },
            {
                text: "Lluvia de Azufre (Victor)",
                star: false,
                crossed: true
            },
            {
                text: "Director Magister",
                star: false,
                crossed: true
            },
            {
                text: "Virtuoso Volcánico",
                star: false,
                crossed: true
            },
            {
                text: "Pasion del capitán Di Rigo",
                star: false,
                crossed: true
            },
            {
                text: "Triple amenaza (Víctor y Arion)",
                star: false,
                crossed: true
            },
            {
                text: "Movimientos armónicos",
                star: true,
                crossed: true
            },
            {
                text: "Asistencia de armonía",
                star: true,
                crossed: true
            }
        ]
    },

    {
        id: "shawn",
        name: "Shawn Frost",

        normal: [
            "Finta de nieve",
            "Ventisca Eterna",
            "Regate aurora",
            "Ciclón",
            "Barrida de lado a lado",
            "Corte giratorio",
            "Vuestra velocidad no es nada"
        ],

        special: [
            {
                text: "Aullido de Lobo",
                star: false,
                crossed: true
            },
            {
                text: "Rompehielos",
                star: false,
                crossed: true
            },
            {
                text: "Hermanos Frosts (Aiden)",
                star: false,
                crossed: true
            },
            {
                text: "Fuego Cruzado (Axel)",
                star: false,
                crossed: true
            },
            {
                text: "Lanza Gélida",
                star: true,
                crossed: true
            }
        ]
    },

    {
        id: "bai-long",
        name: "Bai Long",

        normal: [
            "Fuera de mi vista",
            "Mejor come polvo",
            "Regate supersónico",
            "No eres suficiente",
            "Rizo de Dragón",
            "Proyectil de Ozono",
            "Pingüino Emperador N°2 (Caleb y Lancer)",
            "Pase Dragon",
            "Dragon Ascendente",
            "Presa del Dragón",
            "Regate Draconico"
        ],

        special: [
            {
                text: "Dragon Heráldico, Guiverno Blanco",
                star: false,
                crossed: true
            },
            {
                text: "Zero Magnus (Tezcat)",
                star: false,
                crossed: true
            },
            {
                text: "Defensa de los mejores (Tezcat)",
                star: false,
                crossed: true
            },
            {
                text: "Fuerza Colosal",
                star: false,
                crossed: true
            },
            {
                text: "Aliento Blanco",
                star: true,
                crossed: true
            },
            {
                text: "Ultimate Dragon Combo",
                star: true,
                crossed: true
            }
        ]
    },
    {
        id: "byron",
        name: "Byron Love",

        normal: [
            "Apisonadora",
            "Flecha Divina",
            "Tiro de advertencia",
            "Regate supersónico",
            "Himno de atenea",
            "Remate celestial",
            "La Aurora (Tezcat)",
            "Dúo Ángel x Oscuridad (Tezcat)",
            "Elevación Angelical"
        ],

        special: [
            {
                text: "El poder de un Dios",
                star: false,
                crossed: true
            },
            {
                text: "Dúo improvisado (Axel)",
                star: false,
                crossed: true
            },
            {
                text: "Trio de Corea (Torch y Gazelle)",
                star: false,
                crossed: true
            },
            {
                text: "Omnisaburia divina",
                star: false,
                crossed: true
            },
            {
                text: "Remate caótico (Torch y Gazelle)",
                star: true,
                crossed: true
            }
        ]
    },
    {
        id: "darren",
        name: "Darren LaChance",

        normal: [
            "Mano mágica",
            "Despeje de fuego",
            "Despeje explosivo",
            "Reacción a último momento",
            "Mano infinitas incompletas",
            "¡No Puedo Perder!",
            "Demostración Ante el Maestro"
        ],

        special: [
            {
                text: "Maestro x alumno (Mark)",
                star: false,
                crossed: true
            },
            {
                text: "Mano celestial V",
                star: false,
                crossed: true
            },
            {
                text: "Atrapada sencilla",
                star: false,
                crossed: true
            },
            {
                text: "Defensa dual (Mark)",
                star: false,
                crossed: true
            },
            {
                text: "Manos infinitas",
                star: false,
                crossed: true
            },
            {
                text: "Mano diabólica",
                star: true,
                crossed: true
            }
        ]
    },
    {
        id: "goldie",
        name: "Goldie Lemmon",

        normal: [
            "Pasos aéreos",
            "Tornado de fuego DD (Compañero random)",
            "Pase de confianza",
            "Gol contra la desesperanza",
            "Despeje despreocupado",
            "Tiro amasado",
            "Corte Masa",
            "Disminución pegapasta",
            "Pase masilla"
        ],

        special: [
            {
                text: "Tornado de fuego DT (Victor y Arion)",
                star: false,
                crossed: true
            },
            {
                text: "Entrada por sorpresa",
                star: false,
                crossed: true
            },
            {
                text: "Booqueo perseverante",
                star: false,
                crossed: true
            },
            {
                text: "Guerrera del amanecer, Amaterasu",
                star: false,
                crossed: true
            },
            {
                text: "Flecha de alba",
                star: true,
                crossed: true
            }
        ]
    },
    {
        id: "heath",
        name: "Heath Moore",

        normal: [
            "¡Guarda la espalda!",
            "Duelo de caballeros",
            "Regate del emperador táctico",
            "Punta de la espada",
            "Espada y escudo",
            "Estocada real",
            "Velo luminoso"
        ],

        special: [
            {
                text: "Grid Omega",
                star: false,
                crossed: true
            },
            {
                text: "Campo explosivo",
                star: false,
                crossed: true
            },
            {
                text: "Emperador y Bastón (Lucas)",
                star: false,
                crossed: true
            },
            {
                text: "Marcaje al hombre",
                star: false,
                crossed: true
            },
            {
                text: "Grid Omega 2.0",
                star: true,
                crossed: true
            }
        ]
    },

];







/* =========================================================
   02. DOM ELEMENTS
   ========================================================= */

const charactersGrid =
    document.querySelector("#characters-grid");

const searchInput =
    document.querySelector("#character-search");

const searchResults =
    document.querySelector("#search-results");

const clearSearch =
    document.querySelector("#clear-search");

const noResults =
    document.querySelector("#no-results");

const resetButton =
    document.querySelector("#reset-search");

const scrollTopButton =
    document.querySelector("#scroll-top");

const characterCount =
    document.querySelector("#character-count");

const skillCount =
    document.querySelector("#technique-count");

const visibleCount =
    document.querySelector("#visible-count");

const focusSearch =
    document.querySelector("#focus-search");

const showAllButton =
    document.querySelector("#show-all");


/* =========================================================
   03. STATE
   ========================================================= */

let currentQuery = "";
let searchTimeout = null;


/* =========================================================
   04. NORMALIZE TEXT
   ========================================================= */

function normalizeText(text) {

    return String(text || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();

}


/* =========================================================
   05. GET SKILL TEXT
   ========================================================= */

function getSkillText(skill) {

    if (
        typeof skill === "object" &&
        skill !== null
    ) {
        return skill.text || "";
    }

    return String(skill || "");

}


/* =========================================================
   06. GET SKILL STAR
   ========================================================= */

function isStarSkill(skill) {

    return (
        typeof skill === "object" &&
        skill !== null &&
        skill.star === true
    );

}


/* =========================================================
   07. GET ALL SKILLS
   ========================================================= */

function getAllSkills(character) {

    return [

        ...(character.normal || []),

        ...(character.special || [])

    ];

}


/* =========================================================
   08. COUNT SKILLS
   ========================================================= */

function getSkillCount(character) {

    return getAllSkills(character).length;

}


function getTotalSkills() {

    return characters.reduce(
        (total, character) => {

            return total +
                getSkillCount(character);

        },
        0
    );

}


/* =========================================================
   09. ESCAPE HTML
   ========================================================= */

function escapeHTML(value) {

    return String(value)

        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}


/* =========================================================
   PERSONAL CHECKLIST — LOCAL TO THIS DEVICE
   ========================================================= */

const PERSONAL_PROGRESS_KEY = "characterRequirementsProgress_v1";
let pendingSkillAction = null;

function getPersonalProgress() {
    try {
        return JSON.parse(localStorage.getItem(PERSONAL_PROGRESS_KEY) || "{}");
    } catch (error) {
        console.warn("No se pudo leer el progreso local.", error);
        return {};
    }
}

function isSkillCompleted(skillId) {
    return getPersonalProgress()[skillId] === true;
}

function saveSkillProgress(skillId, completed) {
    const progress = getPersonalProgress();

    if (completed) {
        progress[skillId] = true;
    } else {
        delete progress[skillId];
    }

    try {
        localStorage.setItem(PERSONAL_PROGRESS_KEY, JSON.stringify(progress));
        return true;
    } catch (error) {
        console.error("No se pudo guardar el progreso en este dispositivo.", error);
        return false;
    }
}

function ensureProgressDialog() {
    if (document.querySelector("#personal-progress-dialog")) return;

    const dialog = document.createElement("div");
    dialog.id = "personal-progress-dialog";
    dialog.className = "progress-dialog-backdrop";
    dialog.innerHTML = `
        <section class="progress-dialog" role="dialog" aria-modal="true" aria-labelledby="progress-dialog-title">
            <div class="progress-dialog-orb"><i class="fa-solid fa-list-check"></i></div>
            <span class="progress-dialog-eyebrow">PERSONAL PROGRESS</span>
            <h2 id="progress-dialog-title">¿Completaste este requisito?</h2>
            <p class="progress-dialog-question">¿Deseas marcarlo como listo en tu dispositivo?</p>
            <div class="progress-dialog-skill" id="progress-dialog-skill"></div>
            <div class="progress-dialog-actions">
                <button type="button" class="progress-dialog-cancel" data-progress-cancel>Ahora no</button>
                <button type="button" class="progress-dialog-confirm" data-progress-confirm>
                    <i class="fa-solid fa-check"></i> Sí, marcar como listo
                </button>
            </div>
            <span class="progress-dialog-footnote"><i class="fa-solid fa-lock"></i> Tu progreso es privado y se guarda solo aquí.</span>
        </section>
    `;
    document.body.appendChild(dialog);

    dialog.addEventListener("click", event => {
        if (event.target === dialog || event.target.closest("[data-progress-cancel]")) {
            closeProgressDialog();
        }

        if (event.target.closest("[data-progress-confirm]")) {
            if (!pendingSkillAction) return;

            const { skillId, completed, skillElement } = pendingSkillAction;
            if (saveSkillProgress(skillId, completed)) {
                closeProgressDialog();
                renderCharacters(getVisibleCharacters());
            }
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeProgressDialog();
    });
}

function getVisibleCharacters() {
    const cards = [...document.querySelectorAll(".character-card")];
    return cards
        .map(card => characters.find(character => character.id === card.dataset.characterId))
        .filter(Boolean);
}

function openProgressDialog(skillId, skillName, skillElement) {
    ensureProgressDialog();

    const completed = isSkillCompleted(skillId);
    pendingSkillAction = {
        skillId,
        completed: !completed,
        skillElement
    };

    const dialog = document.querySelector("#personal-progress-dialog");
    const title = dialog.querySelector("#progress-dialog-title");
    const question = dialog.querySelector(".progress-dialog-question");
    const confirm = dialog.querySelector("[data-progress-confirm]");

    title.textContent = completed
        ? "¿Deseas reabrir este requisito?"
        : "¿Completaste este requisito?";

    question.textContent = completed
        ? "Puedes quitar la tilde y devolverlo a tu lista pendiente."
        : "¿Deseas marcarlo como listo en tu dispositivo?";

    dialog.querySelector("#progress-dialog-skill").textContent = skillName;
    confirm.innerHTML = completed
        ? '<i class="fa-solid fa-rotate-left"></i> Volver a pendiente'
        : '<i class="fa-solid fa-check"></i> Sí, marcar como listo';

    dialog.classList.add("visible");
    document.body.classList.add("progress-dialog-open");
    confirm.focus();
}

function closeProgressDialog() {
    const dialog = document.querySelector("#personal-progress-dialog");
    if (dialog) dialog.classList.remove("visible");
    document.body.classList.remove("progress-dialog-open");
    pendingSkillAction = null;
}

document.addEventListener("click", event => {
    const skill = event.target.closest(".skill[data-skill-id]");
    if (!skill) return;

    event.preventDefault();
    openProgressDialog(
        skill.dataset.skillId,
        skill.dataset.skillName,
        skill
    );
});


/* =========================================================
   10. CREATE SKILL
   ========================================================= */

function createSkillHTML(
    skill,
    type = "normal",
    characterId = "",
    skillIndex = 0
) {

    const rawText = getSkillText(skill);
    const text = escapeHTML(rawText);
    const star = isStarSkill(skill);
    const skillId = `${characterId}::${type}::${skillIndex}`;
    const completed = isSkillCompleted(skillId);

    let classes = "skill";

    if (type === "special") classes += " special";
    if (star) classes += " star";
    if (completed) classes += " completed";

    return `
        <button
            type="button"
            class="${classes}"
            data-skill-id="${escapeHTML(skillId)}"
            data-skill-name="${text}"
            aria-pressed="${completed}"
            aria-label="${completed ? "Marcar como pendiente" : "Marcar como completado"}: ${text}"
        >
            <span class="skill-check-indicator" aria-hidden="true">
                <i class="fa-solid ${completed ? "fa-check" : "fa-plus"}"></i>
            </span>

            ${
                star
                    ? `<span class="skill-star" aria-hidden="true">★</span>`
                    : ""
            }

            <span class="skill-text">${text}</span>
            <span class="skill-completed-label">COMPLETADO</span>
        </button>
    `;
}


/* =========================================================
   11. CREATE SKILLS SECTION
   ========================================================= */

function createSkillsSection(
    title,
    skills,
    type,
    characterId
) {

    if (
        !skills ||
        !skills.length
    ) {

        return "";

    }


    const items =
        skills
            .map(
                (skill, index) =>
                    createSkillHTML(
                        skill,
                        type,
                        characterId,
                        index
                    )
            )
            .join("");


    return `

        <div class="skills-section">

            <div class="skills-title">

                ${escapeHTML(title)}

            </div>

            <div class="skills-list">

                ${items}

            </div>

        </div>

    `;

}


/* =========================================================
   12. CREATE CHARACTER CARD
   ========================================================= */

function createCharacterCard(
    character,
    index
) {

    const card =
        document.createElement("article");


    card.className =
        "character-card";


    card.dataset.characterId =
        character.id;


    card.dataset.characterName =
        normalizeText(
            character.name
        );


    card.style.animationDelay =
        `${Math.min(
            index * 0.045,
            0.8
        )}s`;


    const totalSkills =
        getSkillCount(character);


    card.innerHTML = `

        <div class="character-card-inner">


            <div class="character-card-top">

                <span class="character-number">

                    #${String(
                        index + 1
                    ).padStart(3, "0")}

                </span>


                <span class="character-status">

                    DATABASE ENTRY

                </span>

            </div>


            <h2 class="character-name">

                ${escapeHTML(
                    character.name
                )}

            </h2>


            <div class="technique-count">

                <strong>
                    ${totalSkills}
                </strong>

                TECHNIQUES REGISTERED

            </div>


            ${createSkillsSection(
                "NORMAL SKILLS",
                character.normal,
                "normal",
                character.id
            )}


            ${createSkillsSection(
    "SPECIAL / LOCKED",
    character.special,
    "special",
    character.id
)}


${
    character.id === "tachibana"
        ? `
            <div class="tachibana-warning">

                <div class="tachibana-warning-icon">
                    <i class="fa-solid fa-triangle-exclamation"></i>
                </div>

                <div class="tachibana-warning-content">

                    <span class="tachibana-warning-label">
                        TACHIBANA TWIN RULE
                    </span>

                    <p>
                        Técnicas de <strong>Mono</strong> o de
                        <strong>Ardilla</strong> de los Tachibana
                        solo pueden ser de uno de los dos.
                        Si elige ir por las técnicas del
                        <strong>Mono</strong>, el otro gemelo se
                        queda con las de la <strong>Ardilla</strong>
                        y viceversa.
                    </p>

                </div>

            </div>
        `
        : ""
}


                <div class="character-card-footer">
                <span class="card-footer-label">

                    CHARACTER DATABASE

                </span>


                <span class="card-footer-icon">

                    ↗

                </span>

            </div>


        </div>

    `;


    return card;

}


/* =========================================================
   13. RENDER CHARACTERS
   ========================================================= */

function renderCharacters(
    list = characters
) {

    if (!charactersGrid) return;


    charactersGrid.innerHTML = "";


    if (!list.length) {

        showNoResults();

        updateVisibleCount(0);

        return;

    }


    hideNoResults();


    const fragment =
        document.createDocumentFragment();


    list.forEach(
        (character, index) => {

            fragment.appendChild(
                createCharacterCard(
                    character,
                    index
                )
            );

        }
    );


    charactersGrid.appendChild(
        fragment
    );


    updateVisibleCount(
        list.length
    );


    initializeElectricBorders();

    initializeRevealObserver();

}


/* =========================================================
   14. NO RESULTS
   ========================================================= */

function showNoResults() {

    if (!noResults) return;

    noResults.classList.remove(
        "hidden"
    );

}


function hideNoResults() {

    if (!noResults) return;

    noResults.classList.add(
        "hidden"
    );

}


/* =========================================================
   15. COUNTERS
   ========================================================= */

function updateCounters() {

    if (characterCount) {

        characterCount.textContent =
            characters.length;

    }


    if (skillCount) {

        skillCount.textContent =
            getTotalSkills();

    }


    updateVisibleCount(
        characters.length
    );

}


function updateVisibleCount(count) {

    if (!visibleCount) return;

    visibleCount.textContent =
        count;

}


/* =========================================================
   16. SEARCH
   ========================================================= */

function searchCharacters(query) {

    const normalized =
        normalizeText(query);


    currentQuery =
        normalized;


    if (!normalized) {

        renderCharacters(
            characters
        );

        closeSearchResults();

        return;

    }


    const matches =
        characters.filter(
            character => {

                const name =
                    normalizeText(
                        character.name
                    );


                const allSkills =
                    getAllSkills(
                        character
                    );


                const skillsText =
                    normalizeText(
                        allSkills
                            .map(
                                getSkillText
                            )
                            .join(" ")
                    );


                return (

                    name.includes(
                        normalized
                    )

                    ||

                    skillsText.includes(
                        normalized
                    )

                );

            }
        );


    renderCharacters(
        matches
    );


    showSearchResults(
        matches
    );

}


/* =========================================================
   17. SEARCH RESULTS
   ========================================================= */

function showSearchResults(
    matches
) {

    if (!searchResults) return;


    searchResults.innerHTML = "";


    if (!matches.length) {

        searchResults.innerHTML = `

            <div class="search-result">

                <span class="search-result-name">

                    NO CHARACTER FOUND

                </span>

            </div>

        `;


        searchResults.classList.add(
            "active"
        );


        return;

    }


    matches
        .slice(0, 8)
        .forEach(
            character => {

                const result =
                    document.createElement(
                        "button"
                    );


                result.type =
                    "button";


                result.className =
                    "search-result";


                const originalIndex =
                    characters.indexOf(
                        character
                    );


                result.innerHTML = `

                    <span
                        class="search-result-number"
                    >

                        #${String(
                            originalIndex + 1
                        ).padStart(3, "0")}

                    </span>


                    <span
                        class="search-result-name"
                    >

                        ${escapeHTML(
                            character.name
                        )}

                    </span>

                `;


                result.addEventListener(
                    "click",
                    () => {

                        goToCharacter(
                            character
                        );

                    }
                );


                searchResults.appendChild(
                    result
                );

            }
        );


    searchResults.classList.add(
        "active"
    );

}


/* =========================================================
   18. CLOSE SEARCH
   ========================================================= */

function closeSearchResults() {

    if (!searchResults) return;

    searchResults.classList.remove(
        "active"
    );

}


/* =========================================================
   19. GO TO CHARACTER
   ========================================================= */

function goToCharacter(
    character
) {

    closeSearchResults();


    if (searchInput) {

        searchInput.value =
            character.name;

    }


    renderCharacters([
        character
    ]);


    requestAnimationFrame(
        () => {

            const card =
                document.querySelector(
                    `[data-character-id="${CSS.escape(
                        character.id
                    )}"]`
                );


            if (!card) return;


            const header =
                document.querySelector(
                    ".site-header"
                );


            const headerHeight =
                header
                    ? header.offsetHeight
                    : 80;


            const top =
                card.getBoundingClientRect()
                    .top

                +

                window.scrollY

                -

                headerHeight

                -

                30;


            window.scrollTo({

                top:
                    Math.max(
                        0,
                        top
                    ),

                behavior:
                    "smooth"

            });


            setTimeout(
                () => {

                    card.classList.add(
                        "search-highlight"
                    );


                    setTimeout(
                        () => {

                            card.classList.remove(
                                "search-highlight"
                            );

                        },
                        2500
                    );

                },
                500
            );

        }
    );

}


/* =========================================================
   20. CLEAR SEARCH
   ========================================================= */

function clearSearchInput() {

    if (!searchInput) return;


    searchInput.value =
        "";


    currentQuery =
        "";


    if (clearSearch) {

        clearSearch.classList.remove(
            "visible"
        );

    }


    renderCharacters(
        characters
    );


    closeSearchResults();


    searchInput.focus();

}


/* =========================================================
   21. SEARCH EVENTS
   ========================================================= */

if (searchInput) {

    searchInput.addEventListener(
        "input",
        event => {

            const value =
                event.target.value;


            if (clearSearch) {

                clearSearch.classList.toggle(
                    "visible",
                    Boolean(
                        value.trim()
                    )
                );

            }


            clearTimeout(
                searchTimeout
            );


            searchTimeout =
                setTimeout(
                    () => {

                        searchCharacters(
                            value
                        );

                    },
                    40
                );

        }
    );


    searchInput.addEventListener(
        "keydown",
        event => {

            if (
                event.key ===
                "Escape"
            ) {

                clearSearchInput();

                return;

            }


            if (
                event.key ===
                "Enter"
            ) {

                const normalized =
                    normalizeText(
                        searchInput.value
                    );


                if (!normalized)
                    return;


                const first =
                    characters.find(
                        character => {

                            const name =
                                normalizeText(
                                    character.name
                                );


                            return name.includes(
                                normalized
                            );

                        }
                    );


                if (first) {

                    goToCharacter(
                        first
                    );

                }

            }

        }
    );

}


/* =========================================================
   22. CLEAR BUTTON
   ========================================================= */

if (clearSearch) {

    clearSearch.addEventListener(
        "click",
        clearSearchInput
    );

}


/* =========================================================
   23. RESET
   ========================================================= */

if (resetButton) {

    resetButton.addEventListener(
        "click",
        () => {

            clearSearchInput();


            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }
    );

}


/* =========================================================
   24. SHOW ALL
   ========================================================= */

if (showAllButton) {

    showAllButton.addEventListener(
        "click",
        () => {

            clearSearchInput();


            showAllButton.classList.add(
                "active"
            );

        }
    );

}


/* =========================================================
   25. QUICK SEARCH
   ========================================================= */

if (focusSearch) {

    focusSearch.addEventListener(
        "click",
        () => {

            if (!searchInput)
                return;


            searchInput.focus();


            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }
    );

}


/* =========================================================
   26. CLICK OUTSIDE SEARCH
   ========================================================= */

document.addEventListener(
    "click",
    event => {

        if (
            !event.target.closest(
                ".search-wrapper"
            )
        ) {

            closeSearchResults();

        }

    }
);


/* =========================================================
   27. KEYBOARD SHORTCUT
   ========================================================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "/" &&

            document.activeElement !==
            searchInput
        ) {

            event.preventDefault();

            searchInput?.focus();

        }

    }
);


/* =========================================================
   28. ELECTRIC BORDER
   ========================================================= */

function initializeElectricBorders() {

    const cards =
        document.querySelectorAll(
            ".character-card"
        );


    cards.forEach(
        card => {

            if (
                card.dataset.electricReady
            ) {

                return;

            }


            card.dataset.electricReady =
                "true";


            card.addEventListener(
                "pointermove",
                event => {

                    const rect =
                        card.getBoundingClientRect();


                    if (
                        !rect.width ||
                        !rect.height
                    ) {

                        return;

                    }


                    const x =
                        event.clientX -
                        rect.left;


                    const y =
                        event.clientY -
                        rect.top;


                    card.style.setProperty(
                        "--electric-x",
                        `${(
                            x /
                            rect.width
                        ) * 100}%`
                    );


                    card.style.setProperty(
                        "--electric-y",
                        `${(
                            y /
                            rect.height
                        ) * 100}%`
                    );

                }
            );


            card.addEventListener(
                "pointerleave",
                () => {

                    card.style.setProperty(
                        "--electric-x",
                        "50%"
                    );


                    card.style.setProperty(
                        "--electric-y",
                        "50%"
                    );

                }
            );

        }
    );

}


/* =========================================================
   29. SCROLL TOP
   ========================================================= */

function updateScrollTop() {

    if (!scrollTopButton)
        return;


    scrollTopButton.classList.toggle(
        "visible",
        window.scrollY >
        window.innerHeight * 0.65
    );

}


window.addEventListener(
    "scroll",
    updateScrollTop,
    {
        passive: true
    }
);


if (scrollTopButton) {

    scrollTopButton.addEventListener(
        "click",
        () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }
    );

}


/* =========================================================
   30. ACTIVE NAVIGATION
   ========================================================= */

const navLinks =
    document.querySelectorAll(
        ".nav-link"
    );


navLinks.forEach(
    link => {

        link.addEventListener(
            "click",
            () => {

                navLinks.forEach(
                    item => {

                        item.classList.remove(
                            "active"
                        );

                    }
                );


                link.classList.add(
                    "active"
                );

            }
        );

    }
);


/* =========================================================
   31. REVEAL OBSERVER
   ========================================================= */

function initializeRevealObserver() {

    const cards =
        document.querySelectorAll(
            ".character-card"
        );


    if (
        !(
            "IntersectionObserver"
            in window
        )
    ) {

        cards.forEach(
            card => {

                card.classList.add(
                    "is-visible"
                );

            }
        );

        return;

    }


    cards.forEach(
        card => {

            if (
                card.dataset.observerReady
            ) {

                return;

            }


            card.dataset.observerReady =
                "true";


            const observer =
                new IntersectionObserver(
                    entries => {

                        entries.forEach(
                            entry => {

                                if (
                                    entry.isIntersecting
                                ) {

                                    entry.target.classList.add(
                                        "is-visible"
                                    );


                                    observer.unobserve(
                                        entry.target
                                    );

                                }

                            }
                        );

                    },
                    {

                        threshold: 0.05,

                        rootMargin:
                            "0px 0px -30px 0px"

                    }
                );


            observer.observe(
                card
            );

        }
    );

}


/* =========================================================
   32. MOLTEN METAL
   ========================================================= */

const MoltenMetal = {

    container: null,
    renderer: null,
    program: null,
    mesh: null,
    canvas: null,

    animationFrame: 0,

    observer: null,

    resizeObserver: null,

    pageVisible:
        !document.hidden,

    visible: true,

    mouse: {
        targetX: 0.5,
        targetY: 0.5,
        currentX: 0.5,
        currentY: 0.5
    }

};


/* =========================================================
   33. MOLTEN METAL SHADERS
   ========================================================= */

const moltenVertex = `#version 300 es

in vec2 position;

void main() {

    gl_Position =
        vec4(
            position,
            0.0,
            1.0
        );

}
`;


const moltenFragment = `#version 300 es

precision highp float;


uniform vec2 iResolution;
uniform float iTime;

uniform float uSpeed;
uniform float uScale;
uniform float uDetail;
uniform float uGlow;
uniform float uCoreSize;
uniform float uSwirl;
uniform float uFold;
uniform float uBlackPoint;
uniform float uBrightness;

uniform float uColorMode;

uniform float uGrain;
uniform float uGrainIntensity;

uniform float uOpacity;

uniform vec2 uMouse;
uniform float uMouseStrength;

uniform bool uEnableMouse;

uniform vec3 uColor1;
uniform vec3 uColor2;
uniform vec3 uColor3;


out vec4 fragColor;


float hash(vec2 p) {

    return fract(
        sin(
            dot(
                p,
                vec2(
                    12.9898,
                    78.233
                )
            )
        )
        *
        43758.5453
    );

}


void main() {

    float time =
        iTime *
        uSpeed;


    vec2 p =
        uScale *
        (
            (
                gl_FragCoord.xy
                -
                0.5 *
                iResolution.xy
            )
            /
            iResolution.y
        )
        -
        0.5;


    vec2 drift =
        vec2(
            0.0
        );


    if (uEnableMouse) {

        drift =
            (
                uMouse -
                0.5
            )
            *
            uMouseStrength
            *
            2.0;

    }


    p += drift;


    vec2 i =
        p;


    float c =
        0.0;


    float r =
        length(
            p
            +
            vec2(
                sin(time),
                sin(
                    time *
                    0.3
                    +
                    5.0
                )
            )
            *
            0.5
        );


    float d =
        length(p);


    float rot =
        d
        +
        time
        +
        p.x *
        uSwirl;


    float cosRot =
        cos(rot);


    mat2 warp =
        mat2(

            cos(
                rot -
                sin(
                    time /
                    5.0
                )
            ),

            sin(rot),

            -sin(
                cosRot -
                time
            ),

            cosRot

        )
        *
        uFold;


    float glowCore =
        uGlow *
        uCoreSize;


    for (
        float n = 0.0;
        n < 8.0;
        n++
    ) {

        if (
            n >=
            uDetail
        ) {

            break;

        }


        p *= warp;


        float t =
            r
            -
            time /
            (n + 3.0);


        i -=
            p
            +
            vec2(

                cos(
                    t
                    -
                    i.x
                    -
                    r
                )
                +
                sin(
                    t
                    +
                    i.y
                ),

                sin(
                    t
                    -
                    i.y
                )
                +
                cos(
                    t
                    +
                    i.x
                )
                +
                r

            );


        c +=
            glowCore /
            length(
                vec2(

                    sin(
                        i.x
                        +
                        t
                    ),

                    cos(
                        i.y
                        +
                        t
                    )

                )
            );

    }


    c /=
        6.0;


    float intensity =
        max(
            c -
            uBlackPoint,
            0.0
        )
        *
        uBrightness;


    float g =
        clamp(
            intensity,
            0.0,
            1.0
        );


    float mid =
        0.5;


    if (
        uColorMode >
        1.5
    ) {

        mid =
            0.65;

    }

    else if (
        uColorMode >
        0.5
    ) {

        mid =
            0.35;

    }


    vec3 col =
        mix(

            uColor1,
            uColor2,

            smoothstep(
                0.0,
                mid,
                g
            )

        );


    col =
        mix(

            col,
            uColor3,

            smoothstep(
                mid,
                1.0,
                g
            )

        );


    float a =
        g;


    if (
        uGrain >
        0.5
    ) {

        float gr =
            hash(
                gl_FragCoord.xy
                +
                iTime
            );


        a +=
            (
                gr -
                0.5
            )
            *
            uGrainIntensity;

    }


    a =
        clamp(
            a,
            0.0,
            1.0
        )
        *
        uOpacity;


    fragColor =
        vec4(
            col * a,
            a
        );

}
`;


/* =========================================================
   34. HEX TO RGB
   ========================================================= */

function hexToRgb(hex) {

    const result =
        /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i
            .exec(hex);


    if (!result) {

        return [
            1,
            1,
            1
        ];

    }


    return [

        parseInt(
            result[1],
            16
        ) / 255,

        parseInt(
            result[2],
            16
        ) / 255,

        parseInt(
            result[3],
            16
        ) / 255

    ];

}


/* =========================================================
   35. INITIALIZE MOLTEN METAL
   ========================================================= */

function initializeMoltenMetal() {

    const container =
        document.querySelector(
            "#molten-background"
        );


    if (!container) {

        console.warn(
            "Molten Metal: container not found."
        );

        return;

    }


    if (
        typeof OGL ===
        "undefined"
    ) {

        console.error(
            "Molten Metal: OGL no está cargado."
        );

        return;

    }


    MoltenMetal.container =
        container;


    const {

        Renderer,
        Program,
        Mesh,
        Triangle

    } = OGL;


    const renderer =
        new Renderer({

            webgl: 2,

            alpha: true,

            premultipliedAlpha:
                true,

            antialias:
                false,

            dpr:
                Math.min(
                    window.devicePixelRatio || 1,
                    2
                )

        });


    const gl =
        renderer.gl;


    gl.clearColor(
        0,
        0,
        0,
        0
    );


    const canvas =
        gl.canvas;


    canvas.style.width =
        "100%";


    canvas.style.height =
        "100%";


    canvas.style.display =
        "block";


    canvas.style.pointerEvents =
        "auto";


    container.appendChild(
        canvas
    );


    MoltenMetal.renderer =
        renderer;


    MoltenMetal.canvas =
        canvas;


    const geometry =
        new Triangle(gl);


    const color1 =
        hexToRgb(
            "#0b33bd"
        );


    const color2 =
        hexToRgb(
            "#27add1"
        );


    const color3 =
        hexToRgb(
            "#ffffff"
        );


    const program =
        new Program(
            gl,
            {

                vertex:
                    moltenVertex,

                fragment:
                    moltenFragment,

                uniforms: {

                    iTime: {
                        value: 0
                    },

                    iResolution: {
                        value:
                            new Float32Array([
                                1,
                                1
                            ])
                    },

                    uSpeed: {
                        value: 0.35
                    },

                    uScale: {
                        value: 4
                    },

                    uDetail: {
                        value: 3
                    },

                    uGlow: {
                        value: 1.6
                    },

                    uCoreSize: {
                        value: 0.1
                    },

                    uSwirl: {
                        value: 1
                    },

                    uFold: {
                        value: -0.2
                    },

                    uBlackPoint: {
                        value: 0.05
                    },

                    uBrightness: {
                        value: 1.3
                    },

                    uColorMode: {
                        value: 0
                    },

                    uGrain: {
                        value: 1
                    },

                    uGrainIntensity: {
                        value: 0.05
                    },

                    uOpacity: {
                        value: 1
                    },

                    uMouse: {
                        value:
                            new Float32Array([
                                0.5,
                                0.5
                            ])
                    },

                    uMouseStrength: {
                        value: 0.3
                    },

                    uEnableMouse: {
                        value: true
                    },

                    uColor1: {
                        value:
                            new Float32Array(
                                color1
                            )
                    },

                    uColor2: {
                        value:
                            new Float32Array(
                                color2
                            )
                    },

                    uColor3: {
                        value:
                            new Float32Array(
                                color3
                            )
                    }

                }

            }
        );


    const mesh =
        new Mesh(
            gl,
            {
                geometry,
                program
            }
        );


    MoltenMetal.program =
        program;


    MoltenMetal.mesh =
        mesh;


    /* -----------------------------------------------------
       RESIZE
    ----------------------------------------------------- */

    function setSize() {

        const rect =
            container.getBoundingClientRect();


        const width =
            Math.max(
                1,
                Math.floor(
                    rect.width
                )
            );


        const height =
            Math.max(
                1,
                Math.floor(
                    rect.height
                )
            );


        renderer.setSize(
            width,
            height
        );


        const res =
            program.uniforms
                .iResolution
                .value;


        res[0] =
            gl.drawingBufferWidth;


        res[1] =
            gl.drawingBufferHeight;


        renderer.render({
            scene: mesh
        });

    }


    MoltenMetal.resizeObserver =
        new ResizeObserver(
            setSize
        );


    MoltenMetal.resizeObserver.observe(
        container
    );


    setSize();


    /* -----------------------------------------------------
       MOUSE
    ----------------------------------------------------- */

    const handleMouseMove =
        event => {

            const rect =
                canvas.getBoundingClientRect();


            if (
                !rect.width ||
                !rect.height
            ) {

                return;

            }


            MoltenMetal.mouse.targetX =
                (
                    event.clientX -
                    rect.left
                )
                /
                rect.width;


            MoltenMetal.mouse.targetY =
                1 -
                (
                    event.clientY -
                    rect.top
                )
                /
                rect.height;

        };


    const handleMouseLeave =
        () => {

            MoltenMetal.mouse.targetX =
                0.5;


            MoltenMetal.mouse.targetY =
                0.5;

        };


    canvas.addEventListener(
        "mousemove",
        handleMouseMove
    );


    canvas.addEventListener(
        "mouseleave",
        handleMouseLeave
    );


    /* -----------------------------------------------------
       ANIMATION
    ----------------------------------------------------- */

    const startTime =
        performance.now();


    function loop(time) {

        program.uniforms
            .iTime
            .value =
            (
                time -
                startTime
            )
            *
            0.001;


        MoltenMetal.mouse.currentX +=
            0.05 *
            (
                MoltenMetal.mouse.targetX -
                MoltenMetal.mouse.currentX
            );


        MoltenMetal.mouse.currentY +=
            0.05 *
            (
                MoltenMetal.mouse.targetY -
                MoltenMetal.mouse.currentY
            );


        program.uniforms
            .uMouse
            .value[0] =
            MoltenMetal.mouse.currentX;


        program.uniforms
            .uMouse
            .value[1] =
            MoltenMetal.mouse.currentY;


        renderer.render({
            scene: mesh
        });


        MoltenMetal.animationFrame =
            requestAnimationFrame(
                loop
            );

    }


    /* -----------------------------------------------------
       VISIBILITY
    ----------------------------------------------------- */

    MoltenMetal.observer =
        new IntersectionObserver(
            entries => {

                const entry =
                    entries[0];


                MoltenMetal.visible =
                    entry.isIntersecting;


                if (
                    MoltenMetal.visible &&
                    MoltenMetal.pageVisible &&
                    !MoltenMetal.animationFrame
                ) {

                    MoltenMetal.animationFrame =
                        requestAnimationFrame(
                            loop
                        );

                }


                if (
                    !MoltenMetal.visible
                ) {

                    cancelAnimationFrame(
                        MoltenMetal.animationFrame
                    );


                    MoltenMetal.animationFrame =
                        0;

                }

            },
            {
                threshold: 0
            }
        );


    MoltenMetal.observer.observe(
        container
    );


    document.addEventListener(
        "visibilitychange",
        () => {

            MoltenMetal.pageVisible =
                !document.hidden;


            if (
                MoltenMetal.pageVisible &&
                MoltenMetal.visible &&
                !MoltenMetal.animationFrame
            ) {

                MoltenMetal.animationFrame =
                    requestAnimationFrame(
                        loop
                    );

            }


            if (
                !MoltenMetal.pageVisible
            ) {

                cancelAnimationFrame(
                    MoltenMetal.animationFrame
                );


                MoltenMetal.animationFrame =
                    0;

            }

        }
    );


    /* -----------------------------------------------------
       START
    ----------------------------------------------------- */

    MoltenMetal.animationFrame =
        requestAnimationFrame(
            loop
        );


    console.log(
        "Molten Metal initialized."
    );

}


/* =========================================================
   36. INITIALIZE EVERYTHING
   ========================================================= */

function initialize() {

    initializeMoltenMetal();

    renderCharacters();

    updateCounters();

    updateScrollTop();

}


/* =========================================================
   37. DOM READY
   ========================================================= */

if (
    document.readyState ===
    "loading"
) {

    document.addEventListener(
        "DOMContentLoaded",
        initialize
    );

}

else {

    initialize();

}

/* =====================================================
   GENDER NOTICE
===================================================== */

const genderNotice = document.querySelector(".gender-notice");
const genderNoticeClose = document.querySelector(".gender-notice-close");

if (genderNotice && genderNoticeClose) {

    genderNoticeClose.addEventListener("click", () => {

        genderNotice.style.animation = "noticeSlideDown 0.35s ease-in reverse";

        setTimeout(() => {
            genderNotice.remove();
        }, 350);

    });

}

/* =========================================================
   END
   ========================================================= */
