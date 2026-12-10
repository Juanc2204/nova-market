/* =====================================================
   NOVA MARKET - SISTEMA COMPLETO
   Fotografías reales + Catálogo + Inventario
   Buscador + Carrito + Ticket de compra
===================================================== */

const WHATSAPP = "51999999999";

const KEY_PRODUCTS = "novaMarketProductsV2";
const KEY_CART = "novaMarketCartV2";


// =====================================================
// 1. PRODUCTOS DE LA TIENDA
// =====================================================

const PRODUCTOS_INICIALES = [

    // ABARROTES

    {id:"p001",name:"Arroz Costeño Extra 750 g",brand:"Costeño",category:"abarrotes",price:4.50,stock:30,description:"Arroz seleccionado.",emoji:"",image:""},
    {id:"p002",name:"Azúcar Rubia 1 kg",brand:"Timonel",category:"abarrotes",price:4.20,stock:35,description:"Azúcar rubia.",emoji:"",image:""},
    {id:"p003",name:"Azúcar Blanca 1 kg",brand:"Comercial",category:"abarrotes",price:4.50,stock:25,description:"Azúcar blanca.",emoji:"",image:""},
    {id:"p004",name:"Sal de Mesa 1 kg",brand:"Lobos",category:"abarrotes",price:2.50,stock:30,description:"Sal de mesa.",emoji:"",image:""},
    {id:"p005",name:"Avena 3 Ositos 250 g",brand:"3 Ositos",category:"abarrotes",price:3.80,stock:20,description:"Avena para desayunos.",emoji:"",image:""},
    {id:"p006",name:"Lentejas 500 g",brand:"Comercial",category:"abarrotes",price:4.00,stock:25,description:"Lentejas seleccionadas.",emoji:"",image:""},

    // LÁCTEOS

    {id:"p007",name:"Leche Gloria Evaporada 400 g",brand:"Gloria",category:"lacteos",price:4.80,stock:30,description:"Leche evaporada.",emoji:"",image:""},
    {id:"p008",name:"Yogurt Gloria Tutti Frutti 1 L",brand:"Gloria",category:"lacteos",price:7.90,stock:15,description:"Yogurt de frutas.",emoji:"",image:""},

    // ACEITES

    {id:"p009",name:"Aceite Primor Clásico 900 ml",brand:"Primor",category:"aceites",price:9.50,stock:20,description:"Aceite vegetal.",emoji:"",image:""},
    {id:"p010",name:"Aceite Cocinero 900 ml",brand:"Cocinero",category:"aceites",price:8.90,stock:18,description:"Aceite para cocinar.",emoji:"",image:""},

    // PASTAS

    {id:"p011",name:"Fideos Don Vittorio 500 g",brand:"Don Vittorio",category:"pastas",price:3.50,stock:30,description:"Fideos spaghetti.",emoji:"",image:""},
    {id:"p012",name:"Fideos Nicolini 500 g",brand:"Nicolini",category:"pastas",price:3.20,stock:25,description:"Pasta para tus comidas.",emoji:"",image:""},

    // BEBIDAS

    {id:"p013",name:"Inca Kola 1.5 L",brand:"Inca Kola",category:"bebidas",price:7.00,stock:20,description:"Bebida gaseosa.",emoji:"",image:""},
    {id:"p014",name:"Coca-Cola 1.5 L",brand:"Coca-Cola",category:"bebidas",price:7.50,stock:20,description:"Bebida gaseosa.",emoji:"",image:""},
    {id:"p015",name:"Agua San Luis 2.5 L",brand:"San Luis",category:"bebidas",price:3.50,stock:25,description:"Agua de mesa.",emoji:"",image:""},
    {id:"p016",name:"Cifrut 1 L",brand:"Cifrut",category:"bebidas",price:3.50,stock:20,description:"Bebida de frutas.",emoji:"",image:""},

    // LIMPIEZA

    {id:"p017",name:"Detergente Bolívar 730 g",brand:"Bolívar",category:"limpieza",price:8.50,stock:15,description:"Detergente para lavar ropa.",emoji:"",image:""},
    {id:"p018",name:"Lejía Clorox 940 ml",brand:"Clorox",category:"limpieza",price:5.90,stock:15,description:"Producto de limpieza.",emoji:"",image:""},
    {id:"p019",name:"Papel Higiénico Elite",brand:"Elite",category:"limpieza",price:7.50,stock:20,description:"Paquete de papel higiénico.",emoji:"",image:""},

    // CONSERVAS

    {id:"p020",name:"Atún Florida 170 g",brand:"Florida",category:"conservas",price:6.90,stock:20,description:"Conserva de pescado.",emoji:"",image:""},
    {id:"p021",name:"Mayonesa Alacena 475 g",brand:"Alacena",category:"conservas",price:9.90,stock:15,description:"Mayonesa para acompañar tus comidas.",emoji:"",image:""},

    // SNACKS

    {id:"p022",name:"Galletas Soda Field",brand:"Field",category:"snacks",price:3.20,stock:25,description:"Galletas saladas.",emoji:"",image:""},
    {id:"p023",name:"Galletas Oreo 216 g",brand:"Oreo",category:"snacks",price:4.50,stock:20,description:"Galletas de chocolate.",emoji:"",image:""},
    {id:"p024",name:"Papas Lay's 150 g",brand:"Lay's",category:"snacks",price:3.00,stock:20,description:"Papas fritas.",emoji:"",image:""},

    // VERDURAS

    {id:"v001",name:"Tomate Fresco 1 kg",brand:"Fresco",category:"verduras",price:4.50,stock:30,description:"Tomates frescos.",emoji:"",image:""},
    {id:"v002",name:"Papa Blanca 1 kg",brand:"Fresco",category:"verduras",price:3.50,stock:40,description:"Papa blanca seleccionada.",emoji:"",image:""},
    {id:"v003",name:"Cebolla Roja 1 kg",brand:"Fresco",category:"verduras",price:4.00,stock:25,description:"Cebolla roja.",emoji:"",image:""},
    {id:"v004",name:"Zanahoria 1 kg",brand:"Fresco",category:"verduras",price:3.50,stock:25,description:"Zanahorias frescas.",emoji:"",image:""},
    {id:"v005",name:"Lechuga por unidad",brand:"Fresco",category:"verduras",price:2.50,stock:15,description:"Lechuga fresca.",emoji:"",image:""},
    {id:"v006",name:"Pepino 1 kg",brand:"Fresco",category:"verduras",price:3.00,stock:20,description:"Pepinos frescos.",emoji:"",image:""},
    {id:"v007",name:"Brócoli por unidad",brand:"Fresco",category:"verduras",price:3.50,stock:15,description:"Brócoli fresco.",emoji:"",image:""},
    {id:"v008",name:"Ajo 250 g",brand:"Fresco",category:"verduras",price:3.00,stock:20,description:"Ajo fresco.",emoji:"",image:""},
    {id:"v009",name:"Zapallo Macre 1 kg",brand:"Fresco",category:"verduras",price:3.50,stock:15,description:"Zapallo para sopas y guisos.",emoji:"",image:""},
    {id:"v010",name:"Pimiento por unidad",brand:"Fresco",category:"verduras",price:2.00,stock:20,description:"Pimiento fresco.",emoji:"",image:""},
    {id:"v011",name:"Vainita 500 g",brand:"Fresco",category:"verduras",price:3.00,stock:15,description:"Vainitas frescas.",emoji:"",image:""},
    {id:"v012",name:"Choclo por unidad",brand:"Fresco",category:"verduras",price:2.50,stock:20,description:"Choclo fresco.",emoji:"",image:""},

    // FRUTAS

    {id:"f001",name:"Manzana Roja 1 kg",brand:"Fresco",category:"frutas",price:5.50,stock:20,description:"Manzanas frescas.",emoji:"",image:""},
    {id:"f002",name:"Plátano de Seda 1 kg",brand:"Fresco",category:"frutas",price:3.50,stock:25,description:"Plátanos frescos.",emoji:"",image:""},
    {id:"f003",name:"Naranja 1 kg",brand:"Fresco",category:"frutas",price:3.80,stock:25,description:"Naranjas frescas.",emoji:"",image:""},
    {id:"f004",name:"Mandarina 1 kg",brand:"Fresco",category:"frutas",price:4.50,stock:20,description:"Mandarinas frescas.",emoji:"",image:""},
    {id:"f005",name:"Uvas 500 g",brand:"Fresco",category:"frutas",price:6.50,stock:15,description:"Uvas frescas.",emoji:"",image:""},
    {id:"f006",name:"Limón 1 kg",brand:"Fresco",category:"frutas",price:4.00,stock:25,description:"Limones frescos.",emoji:"",image:""}

];


// =====================================================
// 2. FOTOGRAFÍAS REALES DE PRODUCTOS
// =====================================================

// Se utilizan fotografías externas de referencia.
// Si alguna dirección deja de funcionar, puedes
// subir una foto propia desde el panel de administración.

const FOTOS_REALES = {

    // PRODUCTOS EMPACADOS

    p001: "https://costenoalimentos.com.pe/media/1563/Gw1bZUMw0dOAQL26uf7iaWbjPjonEJCHaoDdm7Vg.jpg",

    p002: "https://vegaperu.vtexassets.com/arquivos/ids/169567/570017.jpg?v=638852550289930000",

    p005: "https://media.falabella.com/tottusPE/43002779_1/w%3D800%2Ch%3D800%2Cfit%3Dpad",

    p007: "https://media.falabella.com/tottusPE/42917400_1/w%3D800%2Ch%3D800%2Cfit%3Dpad",

    p008: "https://peruincastore.com/image/cache/catalog/Lacteos/YOGURT/GLORIA-TUTTI-FRUTTI-YOGURT-1L-1100x1100.jpg",

    p009: "https://media.falabella.com/tottusPE/42757360_2/w%3D1500%2Ch%3D1500%2Cfit%3Dcover",

    p010: "https://metroio.vtexassets.com/arquivos/ids/540878-800-auto?aspect=true&height=auto&v=638597684808800000&width=800",

    p011: "https://metroio.vtexassets.com/arquivos/ids/642493-800-auto?aspect=true&height=auto&v=639123897983300000&width=800",

    p014: "https://dojiw2m9tvv09.cloudfront.net/54185/product/1556636462.png?96=&t=1770290802",

    p015: "https://oechsle.vteximg.com.br/arquivos/ids/1350514-1000-1000/image-4de4f9844a264c2daf66fb4690347413.jpg?v=637494470850300000",

    p017: "https://vegaperu.vtexassets.com/arquivos/ids/166983/10079.jpg?v=638596853442000000",

    p018: "https://metroio.vtexassets.com/arquivos/ids/507051/49127001-02-18712.jpg?v=638399865824030000",

    p020: "https://4msurtidos.com/cdn/shop/products/957951.jpg?v=1592959757",

    p022: "https://plazavea.vteximg.com.br/arquivos/ids/16382626-1000-1000/20282832.jpg?v=637970179203600000",

    p023: "https://candylandperu.com/wp-content/uploads/2023/02/oreo.webp",

    p024: "https://mercury.vtexassets.com/arquivos/ids/12954021-800-800?aspect=true&height=800&v=638230612154130000&width=800",


    // VERDURAS

    v001: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=600",

    v002: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=600",

    v004: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=600",

    v005: "https://st.bigc-cs.com/cdn-cgi/image/format%3Dwebp%2Cquality%3D90/public/media/catalog/product/05/02/0213405/0213405_1-20260403150927-.jpg",

    v006: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=600",

    v007: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600",


    // FRUTAS

    f001: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600",

    f002: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600",

    f003: "https://images.unsplash.com/photo-1547514701-42782101795e?w=600",

    f005: "https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=600",

    f006: "https://images.unsplash.com/photo-1519730722595-a5ff788dea4d?w=600"

};


// =====================================================
// 3. CATEGORÍAS
// =====================================================

const CATEGORIAS = {
    abarrotes: "Abarrotes",
    verduras: "Verduras",
    frutas: "Frutas",
    lacteos: "Lácteos",
    bebidas: "Bebidas",
    limpieza: "Limpieza",
    pastas: "Pastas",
    snacks: "Snacks",
    conservas: "Conservas",
    aceites: "Aceites"
};


// =====================================================
// 4. CARGAR Y CONSERVAR PRODUCTOS
// =====================================================

function cargarProductos() {

    try {

       const guardados = localStorage.getItem(KEY_PRODUCTS);

if (!guardados) {
    return PRODUCTOS_INICIALES.map(p => ({
        ...p,
        image: p.image || FOTOS_REALES[p.id] || ""
    }));
}

        const datos = JSON.parse(guardados);

        if (!Array.isArray(datos)) {
            return PRODUCTOS_INICIALES.map(p => ({...p}));
        }

        const lista = datos;

        let cambios = false;

        PRODUCTOS_INICIALES.forEach(original => {

            const existente = lista.find(p => p.id === original.id);

            if (!existente) {

                lista.push({...original});

                cambios = true;

            }

        });

        lista.forEach(producto => {

            if (!producto.image && FOTOS_REALES[producto.id]) {

                producto.image = FOTOS_REALES[producto.id];

                cambios = true;

            }

        });

        if (cambios) {

            localStorage.setItem(
                KEY_PRODUCTS,
                JSON.stringify(lista)
            );

        }

        return lista;

    } catch (error) {

        console.error("Error cargando productos:", error);

        return PRODUCTOS_INICIALES.map(p => ({...p}));

    }

}


let productos = cargarProductos();


// =====================================================
// 5. CARGAR CARRITO
// =====================================================

function cargarCarrito() {

    try {

        const datos = JSON.parse(
            localStorage.getItem(KEY_CART) || "[]"
        );

        if (!Array.isArray(datos)) return [];

        return datos
            .filter(item => item && item.id)
            .map(item => ({
                id: item.id,
                quantity: Math.max(1, Number(item.quantity) || 1)
            }));

    } catch (error) {

        return [];

    }

}

let carrito = cargarCarrito();

let categoriaActual = "todos";
let productoEditando = null;
let ticketActual = null;
let temporizadorMensaje;


// =====================================================
// 6. ELEMENTOS HTML
// =====================================================

const $ = id => document.getElementById(id);

const listaProductos = $("lista-productos");
const listaAdmin = $("admin-product-list");
const formulario = $("product-form");
const panelAdmin = $("admin-panel");
const busqueda = $("busqueda");
const sugerencias = $("search-suggestions");

const itemsCarrito = $("items-carrito");
const contador = $("contador-carrito");
const totalCarrito = $("total-carrito");

const drawer = $("cart-drawer");
const overlay = $("page-overlay");

const ticketModal = $("ticket-modal");
const ticketContenido = $("ticket-contenido");


// =====================================================
// 7. FUNCIONES GENERALES
// =====================================================

function dinero(valor) {

    return "S/ " + Number(valor).toFixed(2);

}


function escapar(texto) {

    return String(texto ?? "").replace(
        /[&<>"']/g,
        caracter => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[caracter]
    );

}


function generarID() {

    return "producto-" +
        Date.now().toString(36) +
        Math.random().toString(36).slice(2, 8);

}


function guardarProductos() {

    try {

        localStorage.setItem(
            KEY_PRODUCTS,
            JSON.stringify(productos)
        );

        return true;

    } catch (error) {

        mostrarMensaje(
            "No se pudo guardar. Revisa el espacio disponible."
        );

        return false;

    }

}


function guardarCarrito() {

    try {

        localStorage.setItem(
            KEY_CART,
            JSON.stringify(carrito)
        );

    } catch (error) {

        console.error(error);

    }

}


function mostrarMensaje(texto) {

    const toast = $("toast");

    toast.textContent = texto;

    toast.classList.add("show");

    clearTimeout(temporizadorMensaje);

    temporizadorMensaje = setTimeout(() => {

        toast.classList.remove("show");

    }, 2600);

}


function fechaActual() {

    return new Date().toLocaleString("es-PE", {
        dateStyle: "short",
        timeStyle: "short"
    });

}


// =====================================================
// 8. FOTOGRAFÍAS Y RESPALDO VISUAL
// =====================================================

function fotoPendiente(texto = "Fotografía no disponible") {

    const elemento = document.createElement("span");

    elemento.textContent = texto;

    elemento.style.fontSize = "11px";
    elemento.style.fontWeight = "700";
    elemento.style.color = "#7028D8";
    elemento.style.background = "#F6E9FF";
    elemento.style.border = "1px dashed #D9B9F4";
    elemento.style.borderRadius = "9px";
    elemento.style.padding = "10px";
    elemento.style.textAlign = "center";

    return elemento;

}


function crearImagen(url, nombre, alFallar) {

    const img = document.createElement("img");

    img.src = url;

    img.alt = nombre;

    img.loading = "lazy";

    img.onerror = () => {

        img.remove();

        alFallar();

    };

    return img;

}


// =====================================================
// 9. BUSCADOR CON FOTOGRAFÍAS
// =====================================================

function mostrarSugerencias() {

    const texto = busqueda.value.toLowerCase().trim();

    sugerencias.replaceChildren();

    if (!texto) {

        sugerencias.hidden = true;

        return;

    }

    const encontrados = productos.filter(producto => {

        return (
            producto.name.toLowerCase().includes(texto) ||
            (producto.brand || "").toLowerCase().includes(texto) ||
            (producto.category || "").toLowerCase().includes(texto)
        );

    }).slice(0, 8);

    sugerencias.hidden = false;

    if (encontrados.length === 0) {

        const mensaje = document.createElement("div");

        mensaje.className = "no-suggestions";

        mensaje.textContent = "No se encontraron productos.";

        sugerencias.appendChild(mensaje);

        return;

    }

    encontrados.forEach(producto => {

        const boton = document.createElement("button");

        boton.type = "button";

        boton.className = "suggestion-item";

        const imagenBox = document.createElement("div");

        imagenBox.className = "suggestion-image";

        if (producto.image) {

            imagenBox.appendChild(
                crearImagen(
                    producto.image,
                    producto.name,
                    () => imagenBox.appendChild(fotoPendiente("Sin foto"))
                )
            );

        } else {

            imagenBox.appendChild(fotoPendiente("Sin foto"));

        }

        const informacion = document.createElement("div");

        informacion.className = "suggestion-info";

        const nombre = document.createElement("strong");

        nombre.textContent = producto.name;

        const categoria = document.createElement("small");

        categoria.textContent =
            CATEGORIAS[producto.category] || "Producto";

        informacion.append(nombre, categoria);

        const precio = document.createElement("span");

        precio.className = "suggestion-price";

        precio.textContent = dinero(producto.price);

        boton.append(imagenBox, informacion, precio);

        boton.addEventListener("click", () => {

            busqueda.value = producto.name;

            seleccionarCategoria("todos");

            mostrarProductos();

            sugerencias.hidden = true;

            $("productos").scrollIntoView({
                behavior: "smooth"
            });

        });

        sugerencias.appendChild(boton);

    });

}


busqueda.addEventListener("input", () => {

    mostrarProductos();

    mostrarSugerencias();

});


busqueda.addEventListener("focus", mostrarSugerencias);


document.addEventListener("click", evento => {

    if (!evento.target.closest(".search-box")) {

        sugerencias.hidden = true;

    }

});


// =====================================================
// 10. TARJETAS DE PRODUCTOS
// =====================================================

function crearTarjeta(producto) {

    const tarjeta = document.createElement("article");

    tarjeta.className = "product-card";

    const imagenBox = document.createElement("div");

    imagenBox.className = "product-image";

    if (producto.image) {

        imagenBox.appendChild(
            crearImagen(
                producto.image,
                producto.name,
                () => imagenBox.appendChild(
                    fotoPendiente("Fotografía pendiente")
                )
            )
        );

    } else {

        imagenBox.appendChild(
            fotoPendiente("Sube una fotografía")
        );

    }

    const informacion = document.createElement("div");

    informacion.className = "product-info";

    const marca = document.createElement("small");

    marca.textContent = producto.brand || "NOVA MARKET";

    const nombre = document.createElement("h3");

    nombre.textContent = producto.name;

    const descripcion = document.createElement("p");

    descripcion.textContent =
        producto.description || "Producto disponible.";

    const stock = document.createElement("small");

    stock.className = "stock-label";

    stock.textContent = producto.stock > 0
        ? "Disponibles: " + producto.stock
        : "Agotado";

    const pie = document.createElement("div");

    pie.className = "product-bottom";

    const precio = document.createElement("strong");

    precio.textContent = dinero(producto.price);

    const boton = document.createElement("button");

    boton.className = "add-button";

    boton.textContent = producto.stock > 0
        ? "Agregar +"
        : "Agotado";

    boton.disabled = producto.stock <= 0;

    boton.addEventListener("click", () => {

        agregarAlCarrito(producto.id);

    });

    pie.append(precio, boton);

    informacion.append(
        marca,
        nombre,
        descripcion,
        stock,
        pie
    );

    tarjeta.append(imagenBox, informacion);

    return tarjeta;

}


// =====================================================
// 11. MOSTRAR PRODUCTOS
// =====================================================

function mostrarProductos() {

    const texto = busqueda.value.toLowerCase().trim();

    const encontrados = productos.filter(producto => {

        const coincideTexto =
            producto.name.toLowerCase().includes(texto) ||
            (producto.brand || "").toLowerCase().includes(texto);

        const coincideCategoria =
            categoriaActual === "todos" ||
            producto.category === categoriaActual;

        return coincideTexto && coincideCategoria;

    });

    listaProductos.replaceChildren();

    encontrados.forEach(producto => {

        listaProductos.appendChild(
            crearTarjeta(producto)
        );

    });

    $("resultado-count").textContent =
        encontrados.length + " productos encontrados";

    $("sin-resultados").hidden =
        encontrados.length !== 0;

}


// =====================================================
// 12. FILTROS DE CATEGORÍAS
// =====================================================

function seleccionarCategoria(categoria) {

    categoriaActual = categoria;

    document.querySelectorAll(".filter-chip").forEach(boton => {

        boton.classList.toggle(
            "active",
            boton.dataset.filter === categoria
        );

    });

    mostrarProductos();

}


document.querySelectorAll("[data-filter]").forEach(boton => {

    boton.addEventListener("click", () => {

        seleccionarCategoria(boton.dataset.filter);

        if (boton.classList.contains("category-card")) {

            $("productos").scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// =====================================================
// 13. PANEL DE ADMINISTRACIÓN
// =====================================================

$("btn-admin").addEventListener("click", () => {

    panelAdmin.hidden = false;

    renderAdmin();

    panelAdmin.scrollIntoView({
        behavior: "smooth"
    });

});


$("cerrar-admin").addEventListener("click", () => {

    panelAdmin.hidden = true;

});


// =====================================================
// 14. ESTADÍSTICAS
// =====================================================

function mostrarEstadisticas() {

    $("stat-productos").textContent = productos.length;

    $("stat-stock").textContent = productos.reduce(
        (suma, producto) => suma + Number(producto.stock),
        0
    );

    $("stat-bajo").textContent = productos.filter(
        producto => producto.stock <= 5
    ).length;

}


// =====================================================
// 15. LISTA DE ADMINISTRACIÓN
// =====================================================

function renderAdmin() {

    mostrarEstadisticas();

    const texto = $("admin-search").value.toLowerCase().trim();

    const encontrados = productos.filter(producto => {

        return (
            producto.name.toLowerCase().includes(texto) ||
            (producto.brand || "").toLowerCase().includes(texto)
        );

    });

    listaAdmin.replaceChildren();

    if (encontrados.length === 0) {

        const mensaje = document.createElement("p");

        mensaje.textContent = "No hay productos registrados.";

        listaAdmin.appendChild(mensaje);

        return;

    }

    encontrados.forEach(producto => {

        const fila = document.createElement("div");

        fila.className = "admin-product-row";

        const info = document.createElement("div");

        info.className = "admin-product-info";

        const nombre = document.createElement("strong");

        nombre.textContent = producto.name;

        const detalle = document.createElement("small");

        detalle.textContent =
            dinero(producto.price) +
            " | Stock: " + producto.stock +
            " | " + (CATEGORIAS[producto.category] || "");

        info.append(nombre, detalle);

        const acciones = document.createElement("div");

        acciones.className = "admin-actions";

        const editar = document.createElement("button");

        editar.className = "edit-button";

        editar.textContent = "✏ Editar";

        editar.addEventListener("click", () => {

            cargarEdicion(producto.id);

        });

        const eliminar = document.createElement("button");

        eliminar.className = "delete-button";

        eliminar.textContent = "🗑 Eliminar";

        eliminar.addEventListener("click", () => {

            eliminarProducto(producto.id);

        });

        acciones.append(editar, eliminar);

        fila.append(info, acciones);

        listaAdmin.appendChild(fila);

    });

}


$("admin-search").addEventListener("input", renderAdmin);


// =====================================================
// 16. VISTA PREVIA DE FOTOGRAFÍAS
// =====================================================

function mostrarVistaPrevia(fuente) {

    const contenedor = $("image-preview");

    contenedor.replaceChildren();

    if (!fuente) {

        const mensaje = document.createElement("small");

        mensaje.textContent = "Vista previa de la fotografía";

        contenedor.appendChild(mensaje);

        return;

    }

    const imagen = crearImagen(
        fuente,
        "Vista previa",
        () => mostrarVistaPrevia("")
    );

    contenedor.appendChild(imagen);

}


$("product-image").addEventListener("change", evento => {

    const archivo = evento.target.files[0];

    if (!archivo) return;

    if (!archivo.type.startsWith("image/")) {

        mostrarMensaje("Selecciona una imagen válida.");

        evento.target.value = "";

        return;

    }

    if (archivo.size > 8 * 1024 * 1024) {

        mostrarMensaje("La imagen debe pesar menos de 8 MB.");

        evento.target.value = "";

        return;

    }

    $("product-image-url").value = "";

    mostrarVistaPrevia(URL.createObjectURL(archivo));

});


$("product-image-url").addEventListener("input", evento => {

    const url = evento.target.value.trim();

    if (url) {

        $("product-image").value = "";

        mostrarVistaPrevia(url);

    }

});


// =====================================================
// 17. COMPRIMIR FOTOGRAFÍA
// =====================================================

function comprimirImagen(archivo) {

    return new Promise((resolve, reject) => {

        const lector = new FileReader();

        lector.onload = () => {

            const imagen = new Image();

            imagen.onload = () => {

                const maximo = 650;

                const escala = Math.min(
                    1,
                    maximo / Math.max(imagen.width, imagen.height)
                );

                const canvas = document.createElement("canvas");

                canvas.width = Math.round(imagen.width * escala);

                canvas.height = Math.round(imagen.height * escala);

                const contexto = canvas.getContext("2d");

                contexto.drawImage(
                    imagen,
                    0,
                    0,
                    canvas.width,
                    canvas.height
                );

                resolve(
                    canvas.toDataURL("image/jpeg", 0.68)
                );

            };

            imagen.onerror = () => reject(
                new Error("No se pudo procesar la imagen.")
            );

            imagen.src = lector.result;

        };

        lector.onerror = () => reject(
            new Error("Error leyendo la fotografía.")
        );

        lector.readAsDataURL(archivo);

    });

}


// =====================================================
// 18. AGREGAR Y EDITAR PRODUCTOS
// =====================================================

formulario.addEventListener("submit", async evento => {

    evento.preventDefault();

    const nombre = $("product-name").value.trim();

    const marca = $("product-brand").value.trim();

    const categoria = $("product-category").value;

    const precioProducto = Number($("product-price").value);

    const stockProducto = Number($("product-stock").value);

    const descripcion = $("product-description").value.trim();

    const archivo = $("product-image").files[0];

    const urlImagen = $("product-image-url").value.trim();

    if (
        !nombre ||
        !Number.isFinite(precioProducto) ||
        precioProducto <= 0 ||
        !Number.isInteger(stockProducto) ||
        stockProducto < 0
    ) {

        mostrarMensaje("Revisa los datos del producto.");

        return;

    }

    if (urlImagen && !archivo) {

        try {

            const url = new URL(urlImagen);

            if (!["http:", "https:"].includes(url.protocol)) {
                throw new Error("URL inválida");
            }

        } catch (error) {

            mostrarMensaje("Escribe una dirección de imagen válida.");

            return;

        }

    }

    const anterior = productoEditando
        ? productos.find(p => p.id === productoEditando)
        : null;

    const botonGuardar = $("save-button");

    botonGuardar.disabled = true;

    botonGuardar.textContent = "Guardando...";

    try {

        let imagen = anterior?.image || "";

        if (archivo) {

            imagen = await comprimirImagen(archivo);

        } else if (urlImagen) {

            imagen = urlImagen;

        }

        const nuevoProducto = {

            id: anterior ? anterior.id : generarID(),

            name: nombre,

            brand: marca,

            category: categoria,

            price: precioProducto,

            stock: stockProducto,

            description: descripcion,

            emoji: "",

            image: imagen

        };

        const copiaAnterior = productos.map(p => ({...p}));

        if (anterior) {

            productos = productos.map(p =>
                p.id === anterior.id ? nuevoProducto : p
            );

        } else {

            productos.unshift(nuevoProducto);

        }

        if (!guardarProductos()) {

            productos = copiaAnterior;

            return;

        }

        carrito = carrito.map(item => {

            const producto = productos.find(p => p.id === item.id);

            if (!producto) return null;

            return {
                id: item.id,
                quantity: Math.min(item.quantity, producto.stock)
            };

        }).filter(item => item && item.quantity > 0);

        guardarCarrito();

        formulario.reset();

        cancelarEdicion();

        actualizarTodo();

        mostrarMensaje(
            anterior
                ? "Producto actualizado correctamente."
                : "Producto agregado correctamente."
        );

    } catch (error) {

        console.error(error);

        mostrarMensaje(
            error.message || "No se pudo guardar el producto."
        );

    } finally {

        botonGuardar.disabled = false;

        botonGuardar.textContent = productoEditando
            ? "💾 Guardar cambios"
            : "💾 Guardar producto";

    }

});


// =====================================================
// 19. CARGAR EDICIÓN
// =====================================================

function cargarEdicion(id) {

    const producto = productos.find(p => p.id === id);

    if (!producto) return;

    productoEditando = id;

    $("product-id").value = id;

    $("product-name").value = producto.name;

    $("product-brand").value = producto.brand || "";

    $("product-category").value = producto.category;

    $("product-price").value = producto.price;

    $("product-stock").value = producto.stock;

    $("product-description").value = producto.description || "";

    $("product-emoji").value = "";

    $("product-image").value = "";

    $("product-image-url").value = "";

    mostrarVistaPrevia(producto.image || "");

    $("form-title").textContent = "✏ Editar producto";

    $("save-button").textContent = "💾 Guardar cambios";

    $("cancel-edit").hidden = false;

    $("product-form").scrollIntoView({
        behavior: "smooth"
    });

}


// =====================================================
// 20. CANCELAR EDICIÓN
// =====================================================

function cancelarEdicion() {

    productoEditando = null;

    formulario.reset();

    $("product-id").value = "";

    $("form-title").textContent = "➕ Agregar producto";

    $("save-button").textContent = "💾 Guardar producto";

    $("cancel-edit").hidden = true;

    mostrarVistaPrevia("");

}


$("cancel-edit").addEventListener("click", cancelarEdicion);


// =====================================================
// 21. ELIMINAR PRODUCTOS
// =====================================================

function eliminarProducto(id) {

    const producto = productos.find(p => p.id === id);

    if (!producto) return;

    if (!confirm("¿Eliminar " + producto.name + "?")) return;

    const copiaAnterior = productos;

    productos = productos.filter(p => p.id !== id);

    carrito = carrito.filter(p => p.id !== id);

    if (!guardarProductos()) {

        productos = copiaAnterior;

        return;

    }

    guardarCarrito();

    if (productoEditando === id) {

        cancelarEdicion();

    }

    actualizarTodo();

    mostrarMensaje("Producto eliminado correctamente.");

}


// =====================================================
// 22. AGREGAR AL CARRITO
// =====================================================

function agregarAlCarrito(id) {

    const producto = productos.find(p => p.id === id);

    if (!producto || producto.stock <= 0) {

        mostrarMensaje("Producto agotado.");

        return;

    }

    const existente = carrito.find(p => p.id === id);

    const cantidad = existente ? existente.quantity : 0;

    if (cantidad >= producto.stock) {

        mostrarMensaje("No hay más unidades disponibles.");

        return;

    }

    if (existente) {

        existente.quantity++;

    } else {

        carrito.push({
            id: id,
            quantity: 1
        });

    }

    renderCarrito();

    mostrarMensaje("Producto agregado al carrito.");

}


// =====================================================
// 23. CAMBIAR CANTIDADES
// =====================================================

function cambiarCantidad(id, cambio) {

    const item = carrito.find(p => p.id === id);

    const producto = productos.find(p => p.id === id);

    if (!item || !producto) return;

    if (cambio > 0 && item.quantity >= producto.stock) {

        mostrarMensaje("Stock máximo alcanzado.");

        return;

    }

    item.quantity += cambio;

    if (item.quantity <= 0) {

        carrito = carrito.filter(p => p.id !== id);

    }

    renderCarrito();

}


// =====================================================
// 24. MOSTRAR CARRITO
// =====================================================

function renderCarrito() {

    carrito = carrito.filter(item => {

        const producto = productos.find(p => p.id === item.id);

        if (!producto || producto.stock <= 0) return false;

        item.quantity = Math.min(item.quantity, producto.stock);

        return item.quantity > 0;

    });

    let total = 0;

    let cantidadTotal = 0;

    itemsCarrito.replaceChildren();

    if (carrito.length === 0) {

        const vacio = document.createElement("p");

        vacio.className = "empty-cart";

        vacio.textContent = "Tu carrito está vacío.";

        itemsCarrito.appendChild(vacio);

    }

    carrito.forEach(item => {

        const producto = productos.find(p => p.id === item.id);

        if (!producto) return;

        const subtotal = producto.price * item.quantity;

        total += subtotal;

        cantidadTotal += item.quantity;

        const fila = document.createElement("div");

        fila.className = "cart-line";

        const info = document.createElement("div");

        info.className = "cart-line-info";

        const nombre = document.createElement("strong");

        nombre.textContent = producto.name;

        const precioUnidad = document.createElement("small");

        precioUnidad.textContent =
            dinero(producto.price) + " por unidad";

        const subtotalTexto = document.createElement("strong");

        subtotalTexto.textContent = dinero(subtotal);

        info.append(nombre, precioUnidad, subtotalTexto);

        const controles = document.createElement("div");

        controles.className = "quantity-controls";

        const menos = document.createElement("button");

        menos.textContent = "−";

        menos.addEventListener("click", () => {
            cambiarCantidad(item.id, -1);
        });

        const numero = document.createElement("span");

        numero.textContent = item.quantity;

        const mas = document.createElement("button");

        mas.textContent = "+";

        mas.addEventListener("click", () => {
            cambiarCantidad(item.id, 1);
        });

        controles.append(menos, numero, mas);

        const eliminar = document.createElement("button");

        eliminar.className = "remove-item";

        eliminar.textContent = "Eliminar";

        eliminar.addEventListener("click", () => {

            carrito = carrito.filter(p => p.id !== item.id);

            renderCarrito();

        });

        fila.append(info, controles, eliminar);

        itemsCarrito.appendChild(fila);

    });

    contador.textContent = cantidadTotal;

    totalCarrito.textContent = dinero(total);

    guardarCarrito();

}


// =====================================================
// 25. ABRIR Y CERRAR CARRITO
// =====================================================

function abrirCarrito() {

    drawer.classList.add("open");

    overlay.classList.add("show");

}


function cerrarCarrito() {

    drawer.classList.remove("open");

    overlay.classList.remove("show");

}


$("abrir-carrito").addEventListener("click", abrirCarrito);

$("cerrar-carrito").addEventListener("click", cerrarCarrito);

overlay.addEventListener("click", cerrarCarrito);


document.addEventListener("keydown", evento => {

    if (evento.key === "Escape") {

        cerrarCarrito();

        ticketModal.hidden = true;

    }

});


// =====================================================
// 26. VACIAR CARRITO
// =====================================================

$("vaciar-carrito").addEventListener("click", () => {

    if (!carrito.length) {

        mostrarMensaje("Tu carrito está vacío.");

        return;

    }

    if (confirm("¿Deseas vaciar el carrito?")) {

        carrito = [];

        renderCarrito();

        mostrarMensaje("Carrito vaciado.");

    }

});


// =====================================================
// 27. GENERAR TICKET
// =====================================================

function generarTicket() {

    if (carrito.length === 0) {

        mostrarMensaje("Agrega productos antes de generar el ticket.");

        return;

    }

    const productosTicket = [];

    for (const item of carrito) {

        const producto = productos.find(p => p.id === item.id);

        if (!producto || item.quantity > producto.stock) {

            mostrarMensaje("Revisa las existencias de tus productos.");

            return;

        }

        productosTicket.push({

            id: producto.id,

            nombre: producto.name,

            precio: producto.price,

            cantidad: item.quantity,

            subtotal: producto.price * item.quantity

        });

    }

    const total = productosTicket.reduce(
        (suma, p) => suma + p.subtotal,
        0
    );

    ticketActual = {

        numero: "NM-" + Date.now(),

        fecha: fechaActual(),

        cliente: $("nombre-cliente").value.trim() || "Cliente general",

        productos: productosTicket,

        total: total,

        estado: "PENDIENTE DE CONFIRMACIÓN"

    };

    mostrarTicket();

    ticketModal.hidden = false;

}


$("generar-ticket").addEventListener("click", generarTicket);


// =====================================================
// 28. MOSTRAR TICKET
// =====================================================

function mostrarTicket() {

    if (!ticketActual) return;

    const filas = ticketActual.productos.map(p => `

        <div class="ticket-product">

            <strong>${escapar(p.nombre)}</strong>

            <div class="ticket-row">
                <span>
                    ${p.cantidad} x ${dinero(p.precio)}
                </span>

                <strong>${dinero(p.subtotal)}</strong>
            </div>

        </div>

    `).join("");

    ticketContenido.innerHTML = `

        <h2>NOVA MARKET</h2>

        <div class="ticket-center">
            <strong>TIENDA DE ABARROTES</strong><br>
            ¡Gracias por tu preferencia!
        </div>

        <div class="ticket-divider"></div>

        <div>N.º: ${escapar(ticketActual.numero)}</div>

        <div>Fecha: ${escapar(ticketActual.fecha)}</div>

        <div>Cliente: ${escapar(ticketActual.cliente)}</div>

        <div class="ticket-status">
            ${escapar(ticketActual.estado)}
        </div>

        <div class="ticket-divider"></div>

        <strong>DETALLE DE COMPRA</strong>

        <div class="ticket-divider"></div>

        ${filas}

        <div class="ticket-divider"></div>

        <div class="ticket-row ticket-total">
            <span>TOTAL</span>
            <span>${dinero(ticketActual.total)}</span>
        </div>

        <div class="ticket-divider"></div>

        <div class="ticket-thanks">
            ¡MUCHAS GRACIAS POR SU COMPRA!<br>
            NOVA MARKET<br>
            Vuelva pronto
        </div>

        <div class="ticket-notice">
            Ticket interno de venta.<br>
            No constituye boleta ni factura electrónica.
        </div>

    `;

    $("confirmar-venta").disabled =
        ticketActual.estado === "VENTA CONFIRMADA";

    $("confirmar-venta").textContent =
        ticketActual.estado === "VENTA CONFIRMADA"
            ? "✓ Venta confirmada"
            : "✓ Confirmar venta";

}


$("cerrar-ticket").addEventListener("click", () => {

    ticketModal.hidden = true;

});


ticketModal.addEventListener("click", evento => {

    if (evento.target === ticketModal) {

        ticketModal.hidden = true;

    }

});


// =====================================================
// 29. IMPRIMIR TICKET
// =====================================================

$("imprimir-ticket").addEventListener("click", () => {

    if (!ticketActual) return;

    document.body.classList.add("printing-ticket");

    window.print();

});


window.addEventListener("afterprint", () => {

    document.body.classList.remove("printing-ticket");

});


// =====================================================
// 30. CONFIRMAR VENTA Y DESCONTAR INVENTARIO
// =====================================================

$("confirmar-venta").addEventListener("click", () => {

    if (
        !ticketActual ||
        ticketActual.estado === "VENTA CONFIRMADA"
    ) {

        return;

    }

    const copiaAnterior = productos.map(p => ({...p}));

    for (const item of ticketActual.productos) {

        const producto = productos.find(p => p.id === item.id);

        if (!producto || producto.stock < item.cantidad) {

            mostrarMensaje(
                "No hay stock suficiente para confirmar la venta."
            );

            return;

        }

    }

    ticketActual.productos.forEach(item => {

        const producto = productos.find(p => p.id === item.id);

        producto.stock -= item.cantidad;

    });

    if (!guardarProductos()) {

        productos = copiaAnterior;

        return;

    }

    ticketActual.estado = "VENTA CONFIRMADA";

    carrito = [];

    guardarCarrito();

    actualizarTodo();

    mostrarTicket();

    mostrarMensaje("Venta confirmada y stock actualizado.");

});


// =====================================================
// 31. ENVIAR PEDIDO POR WHATSAPP
// =====================================================

$("enviar-whatsapp").addEventListener("click", () => {

    if (carrito.length === 0) {

        mostrarMensaje("Tu carrito está vacío.");

        return;

    }

    if (WHATSAPP === "51999999999") {

        alert(
            "Configura tu número de WhatsApp al inicio de script.js."
        );

        return;

    }

    let mensaje =
        "Hola, NOVA MARKET. Deseo realizar este pedido:\n\n";

    carrito.forEach(item => {

        const producto = productos.find(p => p.id === item.id);

        if (!producto) return;

        mensaje +=
            producto.name +
            " x " + item.quantity +
            " = " +
            dinero(producto.price * item.quantity) +
            "\n";

    });

    const total = carrito.reduce((suma, item) => {

        const producto = productos.find(p => p.id === item.id);

        return suma + (
            producto
                ? producto.price * item.quantity
                : 0
        );

    }, 0);

    mensaje += "\nTOTAL: " + dinero(total);

    const url =
        "https://wa.me/" +
        WHATSAPP +
        "?text=" +
        encodeURIComponent(mensaje);

    window.open(url, "_blank");

});


// =====================================================
// 32. ACTUALIZAR TODA LA TIENDA
// =====================================================

function actualizarTodo() {

    mostrarProductos();

    renderAdmin();

    renderCarrito();

}


// =====================================================
// 33. INICIAR NOVA MARKET
// =====================================================

actualizarTodo();

console.log(
    "NOVA MARKET funcionando correctamente."
);