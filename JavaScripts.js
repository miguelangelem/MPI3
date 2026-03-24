/**
 * CLASE ATLAS: Gestiona la lógica del juego y el mapa
 */
class AtlasGame {
    constructor() {
        this.score = 0;
        this.collectedIds = new Set();
        this.currentRegion = "fondo1.jpg";
        
        // Elementos del DOM
        this.mapImage = document.getElementById('map-image');
        this.markerLayer = document.getElementById('markers-layer');
        this.scoreDisplay = document.getElementById('score');
        



















        // Datos de los objetos (Estructura solicitada)
        this.database = {
            "fondo1.jpg": [
                {id:"montanas_rocosas", type:"Maravilla_natural", name:"Montañas Rocosas", description:"Gran cadena montañosa de Norteamérica.", img: "imagenes/rocosas.jpg", link:"https://es.wikipedia.org/wiki/Montañas_Rocosas", x:36.6, y:43.8},
                {id:"yellowstone", type:"Maravilla_natural", name:"Yellowstone", description:"Parque nacional famoso por sus géiseres.", img: "imagenes/yellowstone.jpg", link:"https://es.wikipedia.org/wiki/Parque_nacional_de_Yellowstone", x:47.2, y:53.59},
                {id:"alce", type:"Animal_grande", name:"Alce", description:"El ciervo más grande del mundo.", img: "imagenes/alce.jpg", link:"https://es.wikipedia.org/wiki/Alces_alces", x:51.5, y:39},
                {id:"cataratas_niagara", type:"Maravilla_natural", name:"Cataratas del Niágara", description:"Cascadas masivas en la frontera de Canadá y EE.UU.", img: "imagenes/niagara.jpg", link:"https://es.wikipedia.org/wiki/Cataratas_del_Niágara", x:81.9, y:60},
                {id:"halloween", type:"Festividad", name:"Halloween", description:"Víspera de la conmemoración cristiana occidental de Todos los Santos. Inicia la conmemoración de Allhallowtide.", img: "imagenes/halloween.jpg", link:"https://es.wikipedia.org/wiki/Halloween", x:91.1, y:52.8},
                {id:"oso_pardo", type:"Animal_grande", name:"Oso Pardo", description:"Un gran mamífero omnívoro que habita en bosques y montañas.", img: "imagenes/osopardo.jpg", link:"https://es.wikipedia.org/wiki/Ursus_arctos", x:55.7, y:31.9},
                {id:"aguila_calva", type:"Animal_Volador", name:"Águila Calva", description:"Ave símbolo de Estados Unidos, conocida por su gran tamaño y fuerza.", img: "imagenes/aguilacalva.jpg", link:"https://es.wikipedia.org/wiki/Haliaeetus_leucocephalus", x:49.1, y:56.6},
                {id:"las_vegas", type:"Ciudad", name:"Las Vegas", description:"Ciudad famosa por sus casinos, espectáculos y vida nocturna.", img: "imagenes/lasvegas.jpg", link:"https://es.wikipedia.org/wiki/Las_Vegas", x:31.9, y:66.8},
                {id:"cactus", type:"Arbol_o_Planta", name:"Cáctus", description:"Planta adaptada al desierto que almacena agua en sus tejidos.", img: "imagenes/cactus.jpg", link:"https://es.wikipedia.org/wiki/Cactaceae", x:33, y:75},
                {id:"sequoya_gigante", type:"Arbol_o_Planta", name:"Secuoya Gigante", description:"Uno de los árboles más grandes y longevos del planeta.", img:"imagenes/secuoya.jpg", link:"https://es.wikipedia.org/wiki/Sequoiadendron_giganteum", x:29, y:63},    
                {id:"vancouver", type:"Ciudad", name:"Vancouver", description:"Ciudad canadiense conocida por su naturaleza y calidad de vida.", img:"imagenes/vancouver.jpg", link:"https://es.wikipedia.org/wiki/Vancouver", x:29.3, y:39},
                {id:"san_francisco", type:"Ciudad", name:"San Francisco", description:"Ciudad famosa por sus colinas, tranvías y el puente Golden Gate.", img:"imagenes/sanfrancisco.jpg", link:"https://es.wikipedia.org/wiki/San_Francisco", x:27.2, y:57.9},
                {id:"puente_golden_gate", type:"Grandes_Edificaciones", name:"Puente Golden Gate", description:"Uno de los puentes más famosos del mundo ubicado en California.", img:"imagenes/goldengate.jpg", link:"https://es.wikipedia.org/wiki/Golden_Gate_Bridge", x:25.5, y:60.3},
                {id:"silicon_valley", type:"Tecnologia", name:"Silicon Valley", description:"Región tecnológica donde nacieron grandes empresas como Apple y Google.", img:"imagenes/siliconvalley.jpg", link:"https://es.wikipedia.org/wiki/Silicon_Valley", x:24.9, y:65.2},
                {id:"los_angeles", type:"Gran_Ciudad", name:"Los Ángeles", description:"Ciudad conocida por Hollywood y la industria del cine.", img:"imagenes/losangeles.jpg", link:"https://es.wikipedia.org/wiki/Los_%C3%81ngeles", x:24.9, y:68.2},
                {id:"hollywood", type:"Sitio", name:"Hollywood", description:"Centro mundial de la industria cinematográfica.", img:"imagenes/hollywood.jpg", link:"https://es.wikipedia.org/wiki/Hollywood", x:28, y:71},
                {id:"marilyn_monroe", type:"Persona_Famosa", name:"Marilyn Monroe", description:"Actriz icónica del cine estadounidense del siglo XX.", img:"imagenes/marilynmonroe.jpg", link:"https://es.wikipedia.org/wiki/Marilyn_Monroe", x:29.5, y:70.1},
                {id:"Henry_ford", type:"Genios_e_Inventores", name:"Henry Ford", description:"Introdujo el modelo Ford T en el mercado automovilistico", img:"imagenes/henryford.jpeg", link:"https://es.wikipedia.org/wiki/Henry_Ford", x:75.4, y:53.4},
                {id:"phoenix", type:"ciudad", name:"Phoenix", description:"Ciudad ubicada en el desierto de Arizona.", imageUrl:"https://placehold.co/300x200", link:"https://es.wikipedia.org/wiki/Phoenix", x:36.5, y:77.1},
                {id:"gran_canon", type:"Maravilla_Natural", name:"Gran Cañón", description:"Una impresionante formación natural creada por el río Colorado.", img:"imagenes/grancanon.jpg", link:"https://es.wikipedia.org/wiki/Gran_Ca%C3%B1%C3%B3n", x:36.5, y:71.1},
                {id:"indios_yaquis", type:"Cultura", name:"Indios Yaquis", description:"Pueblo indígena originario del norte de México.", img:"imagenes/yaquis.jpg", link:"https://es.wikipedia.org/wiki/Yaqui", x:53, y:87},
                {id:"cascada_agua_azul", type:"Maravilla_Natural", name:"Cascada de Agua Azul", description:"Hermosas cascadas ubicadas en Chiapas, México.", img:"imagenes/aguaazul.jpg", link:"https://es.wikipedia.org/wiki/Cascadas_de_Agua_Azul", x:60, y:90},
                {id:"energia_nuclear", type:"Energia", name:"Energía Nuclear", description:"Forma de energía obtenida a partir de reacciones nucleares.", img:"imagenes/energianuclear.jpg", link:"https://es.wikipedia.org/wiki/Energ%C3%ADa_nuclear", x:65, y:65},
                
                
                



            ],
            "fondo2.jpg": [
                {id:"chichen_itza", type:"Maravilla", name:"Chichén Itzá", description:"Ciudad maya famosa en México.", img: "imagenes/chichen.jpg", link:"https://es.wikipedia.org/wiki/Chichén_Itzá", x:45, y:55},
                {id:"cancun", type:"Ciudad_interesante", name:"Cancún", description:"Destino turístico famoso por sus playas y vida nocturna.", img:"imagenes/cancun.jpg", link:"https://es.wikipedia.org/wiki/Cancún", x:60, y:80},
                {id:"teotihuacan", type:"Ruina", name:"Teotihuacán", description:"Antigua ciudad prehispánica famosa por sus pirámides.", img:"imagenes/teotihuacan.jpg", link:"https://es.wikipedia.org/wiki/Teotihuacán", x:50, y:80},
                {id:"cenote_sagrado", type:"Ruina", name:"Cenote Sagrado", description:"Cenote ubicado en Chichén Itzá, utilizado para ceremonias mayas.", img:"imagenes/cenote.jpg", link:"https://es.wikipedia.org/wiki/Cenote_Sagrado_de_Chichén_Itzá", x:45, y:55},
            ]
            // Agregar el resto de las regiones siguiendo este patrón...
        };


















        this.initPanzoom();
        this.setupEventListeners();
        this.renderMarkers();
    }



    initPanzoom() {
        const elem = document.getElementById('map-container');
        this.pz = Panzoom(elem, {
            maxScale: 4,
            minScale: 0.5,
            contain: 'outside'
        });
        
        // Habilitar zoom con la rueda del ratón
        elem.parentElement.addEventListener('wheel', this.pz.zoomWithWheel);
    }

    setupEventListeners() {
        // Cambio de Región
        document.getElementById('region-selector').addEventListener('change', (e) => {
            this.changeRegion(e.target.value);
        });

        // Cerrar Modal
        document.getElementById('close-modal').addEventListener('click', () => {
            document.getElementById('info-modal').classList.remove('active');
        });
    }

    changeRegion(imgSrc) {
        this.currentRegion = imgSrc;
        this.mapImage.src = imgSrc;
        // Al cargar imagen nueva, resetear zoom y renderizar marcadores
        this.mapImage.onload = () => {
            this.pz.reset();
            this.renderMarkers();
        };
    }

    renderMarkers() {
        this.markerLayer.innerHTML = '';
        const items = this.database[this.currentRegion] || [];

        items.forEach(item => {
            const btn = document.createElement('div');
            btn.className = 'marker';
            btn.style.left = `${item.x}%`;
            btn.style.top = `${item.y}%`;
            btn.innerHTML = this.getIcon(item.type);
            
            btn.onclick = (e) => {
                e.stopPropagation();
                this.showDetails(item);
            };
            
            this.markerLayer.appendChild(btn);
        });
    }








    getIcon(type) {
        // Retorna un emoji o icono basado en el tipo
        const icons = {
            "Animal": "🐾",
            "Animal_Marino": "🐠",
            "Animal_Volador": "🦅",
            "Animal_Grande": "🐘",
            "Animal_Peligroso": "🦈",
            "Animal_Amigable": "🐶",
            "Felinos": "🐱",
            "Sitio": "📍",
            "Maravilla": "✨",
            "Maravilla_Natural": "🌿",
            "Naturaleza": "🌎",
            "Ruina": "🏛️",
            "Cultura": "🎭",
            "Gran_Ciudad": "🏙️",
            "Grandes_Edificaciones": "🏗️",
            "Ciudad": "🏘️",
            "Energia": "⚡",
            "Gran_Lider": "👑",
            "Persona_Famosa": "👤",
            "Genios_e_Inventores": "🧠",
            "Artista/Escritor": "🎨",
            "Musica": "🎵",
            "Mitologia": "🐉",
            "Gastronomias": "🍲",
            "Estatua": "🗿",
            "Ciudad_interesante": "🏘️",
            "Recreacion": "🎢",
            "Festividad": "🎉",
            "Arquitectos": "👷",
            "Museos": "🏛️",
            "Centro_religioso": "⛪",
            "Arbol_o_Planta": "🌳",
            "Tecnologia": "💻",
        };
        return icons[type] || "❓";
    }




    




    showDetails(item) {
        // Actualizar UI del Modal
        document.getElementById('item-title').innerText = item.name;
        document.getElementById('item-desc').innerText = item.description;
        document.getElementById('item-img').src = item.img;
        document.getElementById('item-link').href = item.link;
        
        document.getElementById('info-modal').classList.add('active');

        // Lógica de Gamificación
        if (!this.collectedIds.has(item.id)) {
            this.collectedIds.add(item.id);
            this.score++;
            this.scoreDisplay.innerText = this.score;
            this.checkMissions(item);
        }
    }

    checkMissions(item) {
        // Ejemplo de sistema de misiones simple
        const panel = document.getElementById('mission-panel');
        if(this.score >= 3) {
            panel.innerText = "¡Misión Cumplida! Has explorado 3 sitios.";
            panel.style.color = "green";
        }
    }
}

// Iniciar el juego al cargar la página
window.onload = () => {
    window.game = new AtlasGame();
};