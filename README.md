# Gestoría Cass - Sitio Web Oficial

Sitio web institucional de alta estética y alto impacto para **Gestoría Cass**, especializado en la asesoría, gestión y acompañamiento legal para la adquisición de armas de fuego y la realización de trámites ante la Secretaría de la Defensa Nacional (SEDENA) en México.

## Características del Sitio

1. **Diseño Visual Premium**: 
   - Estética corporativa y táctica del sector de seguridad y armamento.
   - Fondos en gris grafito, negro mate y carbón, complementados con acentos en naranja de seguridad (`#ff5500`) y verde olivo táctico (`#60744b`).
   - Estructuración limpia en base a retículas con hilos y bordes finos de 1px.
2. **Catálogo Homologado de Servicios**:
   - Tarifa única transparente de **$1,500.00 MXN** por gestoría con cobertura nacional en toda la República Mexicana.
   - Detalle claro del alcance operativo de los tres pilares de servicio (Protección Domiciliaria, Uso Deportivo/Caza y Cambio de Propietario entre Particulares).
3. **Módulo de Reseñas Tácticas**:
   - Testimonios reales con calificación de 5 estrellas e insignias de verificación táctica, cuidando la confidencialidad y anonimato de los clientes.
4. **Lógica de Conversión por WhatsApp**:
   - Formulario de contacto que valida los campos de pre-registro (nombre, correo, teléfono, estado y servicio) y genera una inyección automatizada a la API de WhatsApp, abriendo un chat directo con el expediente estructurado.
5. **Cumplimiento Legal Obligatorio**:
   - Incorpora la leyenda institucional correspondiente en el pie de página de forma permanente sobre la Ley Federal de Armas de Fuego y Explosivos.
6. **Desempeño y SEO**:
   - Desarrollado puramente con HTML5 semántico, Vanilla CSS y JavaScript, sin frameworks pesados para un tiempo de carga instantáneo y excelente indexación.

## Estructura de Archivos

- `index.html`: Estructura principal, contenido legal y metadatos SEO.
- `styles.css`: Estilos visuales, retículas de bordes finos, paleta táctica y diseño responsivo.
- `script.js`: Menú móvil responsivo, autocompletado de servicios desde las tarjetas y formato de redirección a WhatsApp.
- `assets/hero_bg.png`: Imagen de fondo premium para la sección principal (hero).

## Instrucciones de Ejecución Local

Para visualizar el sitio localmente, puede seguir cualquiera de estos métodos:

1. **Apertura Directa**:
   Simplemente haga doble clic sobre el archivo `index.html` para abrirlo en cualquier navegador web moderno.

2. **Servidor Local Rápido (Python)**:
   Si desea servir el sitio localmente a través de HTTP:
   ```bash
   python -m http.server 8000
   ```
   Luego abra su navegador en `http://localhost:8000`.
