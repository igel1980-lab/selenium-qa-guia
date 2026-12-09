// Contenido de los 7 días. Cada día: teoría (sections), código, ejercicio y mini-test.
// Webs de práctica: https://the-internet.herokuapp.com y https://www.saucedemo.com

export const DAYS = [
  // ───────────────────────── DÍA 1 ─────────────────────────
  {
    n: 1,
    title: 'Puesta a punto y Python para tests',
    minutes: 75,
    goals: [
      'Saber qué es Selenium y qué NO es',
      'Tener Python + Selenium funcionando en tu ordenador',
      'Repasar el Python mínimo que se usa en tests',
    ],
    sections: [
      {
        h: '¿Qué es Selenium?',
        html: `<p><strong>Selenium WebDriver</strong> es una librería para <em>controlar un navegador real</em> desde código: abrir páginas, hacer clic, escribir, leer textos. Se usa sobre todo para <strong>pruebas automatizadas de interfaz (UI / end-to-end)</strong>.</p>
<ul>
<li><strong>Selenium WebDriver</strong>: la librería que usarás (lo que preguntan en entrevistas).</li>
<li><strong>Selenium Grid</strong>: ejecutar tests en varias máquinas/navegadores en paralelo.</li>
<li><strong>Selenium IDE</strong>: extensión de navegador para grabar y reproducir (poco usado en equipos profesionales).</li>
</ul>
<p>Selenium <strong>no</strong> es un framework de tests: no tiene asserts ni informes. Para eso se combina con <strong>pytest</strong> (en Python).</p>
<p class="tip">💬 Frase de entrevista: <em>"Selenium automatiza el navegador a través del protocolo WebDriver, que es un estándar W3C; cada navegador tiene su driver (chromedriver, geckodriver...)."</em></p>`,
      },
      {
        h: 'Cómo funciona por dentro',
        html: `<p>Tu test en Python → <strong>librería Selenium</strong> → peticiones HTTP (protocolo <strong>W3C WebDriver</strong>) → <strong>driver</strong> del navegador (p. ej. <code>chromedriver</code>) → <strong>navegador</strong>.</p>
<p>Desde <strong>Selenium 4.6</strong> existe <strong>Selenium Manager</strong>: descarga el driver correcto automáticamente. Ya no hace falta bajar chromedriver a mano ni usar <code>webdriver-manager</code>.</p>`,
      },
      {
        h: 'Instalación (en tu ordenador)',
        html: `<ol>
<li>Instala Python 3.10+ desde <a href="https://www.python.org/downloads/" target="_blank" rel="noopener">python.org</a> (en Windows marca <em>"Add Python to PATH"</em>).</li>
<li>Crea una carpeta <code>selenium-practica</code> y abre una terminal en ella.</li>
<li>Crea un entorno virtual: <code>python -m venv .venv</code></li>
<li>Actívalo: Windows <code>.venv\\Scripts\\activate</code> · Mac/Linux <code>source .venv/bin/activate</code></li>
<li>Instala: <code>pip install selenium pytest</code></li>
<li>Necesitas Google Chrome instalado.</li>
</ol>`,
      },
      {
        h: 'Python mínimo para tests',
        html: `<p>Lo que más vas a usar: <strong>variables, funciones, listas, bucles <code>for</code>, <code>if</code>, clases</strong> (para Page Objects) y <strong><code>assert</code></strong>.</p>
<p><code>assert condición, "mensaje"</code> lanza un error si la condición es falsa. pytest usa exactamente esto para decidir si un test pasa o falla.</p>`,
      },
    ],
    code: [
      {
        title: 'Tu primer script de Selenium',
        py: `from selenium import webdriver
from selenium.webdriver.common.by import By

driver = webdriver.Chrome()          # Selenium Manager descarga el driver
driver.get("https://the-internet.herokuapp.com/")

print(driver.title)                  # "The Internet"
heading = driver.find_element(By.TAG_NAME, "h1")
print(heading.text)                  # "Welcome to the-internet"

driver.quit()                        # cierra el navegador y el driver
`,
      },
      {
        title: 'Python mínimo: funciones, listas, clases y assert',
        py: `def suma(a, b):
    return a + b

assert suma(2, 3) == 5, "la suma falla"

usuarios = ["standard_user", "locked_out_user"]
for u in usuarios:
    if u.startswith("locked"):
        print(u, "está bloqueado")

class Usuario:
    def __init__(self, nombre, clave):
        self.nombre = nombre
        self.clave = clave

    def saludo(self):
        return f"Hola, {self.nombre}"

ana = Usuario("ana", "1234")
assert ana.saludo() == "Hola, ana"
`,
      },
    ],
    exercise: {
      statement: 'Escribe un script que abra https://www.saucedemo.com, imprima el título de la página y compruebe con <code>assert</code> que el título es "Swag Labs". Cierra el navegador al final, aunque falle el assert.',
      hint: 'Usa <code>try / finally</code> para que <code>driver.quit()</code> se ejecute siempre.',
      solution: `from selenium import webdriver

driver = webdriver.Chrome()
try:
    driver.get("https://www.saucedemo.com")
    print(driver.title)
    assert driver.title == "Swag Labs", f"Título inesperado: {driver.title}"
finally:
    driver.quit()
`,
    },
    quiz: [
      { q: '¿Qué es Selenium WebDriver?', options: ['Un framework de tests con asserts e informes', 'Una librería para controlar un navegador real desde código', 'Una herramienta de pruebas de carga', 'Un navegador headless'], answer: 1, why: 'WebDriver controla el navegador; los asserts e informes los pone pytest.' },
      { q: '¿Qué hace Selenium Manager (Selenium 4.6+)?', options: ['Ejecuta tests en paralelo', 'Graba y reproduce acciones', 'Descarga automáticamente el driver correcto', 'Genera informes HTML'], answer: 2, why: 'Gestiona drivers y navegadores; ya no hace falta bajar chromedriver a mano.' },
      { q: '¿Diferencia entre driver.close() y driver.quit()?', options: ['Ninguna', 'close() cierra la pestaña actual; quit() cierra todo y termina el driver', 'quit() cierra la pestaña; close() todo', 'close() solo existe en Firefox'], answer: 1, why: 'Al final de un test usa siempre quit() para no dejar procesos colgados.' },
      { q: '¿Qué protocolo usa Selenium 4 para hablar con el navegador?', options: ['JSON Wire Protocol', 'W3C WebDriver', 'SOAP', 'gRPC'], answer: 1, why: 'Selenium 4 usa el estándar W3C WebDriver (Selenium 3 usaba JSON Wire).' },
      { q: '¿Para qué sirve un entorno virtual (venv)?', options: ['Para ejecutar el navegador sin ventana', 'Para aislar las librerías de cada proyecto', 'Para acelerar los tests', 'Es obligatorio para Selenium'], answer: 1, why: 'Cada proyecto tiene sus propias versiones de librerías sin interferir con otros.' },
    ],
  },

  // ───────────────────────── DÍA 2 ─────────────────────────
  {
    n: 2,
    title: 'WebDriver y localizadores',
    minutes: 80,
    goals: [
      'Conocer las 8 estrategias de localización (By)',
      'Escribir selectores CSS y XPath básicos',
      'Saber elegir un buen localizador y defender tu elección',
    ],
    sections: [
      {
        h: 'find_element y find_elements',
        html: `<ul>
<li><code>driver.find_element(By.X, "valor")</code> → devuelve <strong>un</strong> elemento. Si no existe lanza <code>NoSuchElementException</code>.</li>
<li><code>driver.find_elements(By.X, "valor")</code> → devuelve una <strong>lista</strong> (vacía si no hay ninguno, <em>no lanza error</em>). Útil para comprobar que algo NO existe.</li>
</ul>
<p class="warn">⚠️ La sintaxis antigua <code>find_element_by_id(...)</code> se eliminó en Selenium 4.3. Si la usas en una entrevista, se nota que estudiaste material viejo.</p>`,
      },
      {
        h: 'Las estrategias de By',
        html: `<p><code>By.ID</code>, <code>By.NAME</code>, <code>By.CLASS_NAME</code>, <code>By.TAG_NAME</code>, <code>By.LINK_TEXT</code>, <code>By.PARTIAL_LINK_TEXT</code>, <code>By.CSS_SELECTOR</code>, <code>By.XPATH</code>.</p>
<p><strong>Orden de preferencia</strong> (lo que suele querer oír el entrevistador):</p>
<ol>
<li><strong>ID</strong> o un atributo de test dedicado (<code>data-test</code>, <code>data-testid</code>) → estable y rápido.</li>
<li><strong>CSS selector</strong> → rápido y legible.</li>
<li><strong>XPath</strong> → cuando necesitas buscar por texto o subir al elemento padre.</li>
</ol>
<p>Evita localizadores frágiles: XPath absolutos (<code>/html/body/div[2]/div/...</code>), clases autogeneradas (<code>css-1x2y3z</code>) o posiciones.</p>`,
      },
      {
        h: 'Chuleta CSS',
        html: `<table>
<tr><td><code>#login</code></td><td>id="login"</td></tr>
<tr><td><code>.btn</code></td><td>class="btn"</td></tr>
<tr><td><code>input[name='q']</code></td><td>atributo</td></tr>
<tr><td><code>[data-test='username']</code></td><td>atributo de test</td></tr>
<tr><td><code>form .btn</code></td><td>descendiente</td></tr>
<tr><td><code>ul > li</code></td><td>hijo directo</td></tr>
<tr><td><code>li:nth-child(2)</code></td><td>segundo hijo</td></tr>
<tr><td><code>a[href^='https']</code></td><td>empieza por</td></tr>
<tr><td><code>[id*='user']</code></td><td>contiene</td></tr>
</table>`,
      },
      {
        h: 'Chuleta XPath',
        html: `<table>
<tr><td><code>//button[@id='login']</code></td><td>por atributo</td></tr>
<tr><td><code>//button[text()='Login']</code></td><td>texto exacto</td></tr>
<tr><td><code>//a[contains(text(),'Olvid')]</code></td><td>texto parcial</td></tr>
<tr><td><code>//input[@type='text' and @name='q']</code></td><td>varias condiciones</td></tr>
<tr><td><code>//label[text()='Email']/following-sibling::input</code></td><td>hermano siguiente</td></tr>
<tr><td><code>//span[text()='Precio']/..</code></td><td>subir al padre</td></tr>
<tr><td><code>(//li)[3]</code></td><td>el tercero</td></tr>
</table>
<p class="tip">💬 <em>"Uso XPath relativo (<code>//</code>), nunca absoluto (<code>/html/...</code>), y solo cuando CSS no me basta, por ejemplo para buscar por texto."</em></p>
<p>Truco: en Chrome DevTools (F12) → pestaña Elements → <kbd>Ctrl+F</kbd> y pega un CSS o XPath para comprobar cuántos elementos encuentra.</p>`,
      },
      {
        h: 'Leer información de un elemento',
        html: `<ul>
<li><code>el.text</code> → texto visible</li>
<li><code>el.get_attribute("value")</code> → valor de un atributo (p. ej. lo escrito en un input)</li>
<li><code>el.is_displayed()</code>, <code>el.is_enabled()</code>, <code>el.is_selected()</code></li>
<li><code>driver.title</code>, <code>driver.current_url</code></li>
</ul>`,
      },
    ],
    code: [
      {
        title: 'Localizadores en saucedemo',
        py: `from selenium import webdriver
from selenium.webdriver.common.by import By

driver = webdriver.Chrome()
driver.get("https://www.saucedemo.com")

usuario = driver.find_element(By.ID, "user-name")
clave = driver.find_element(By.CSS_SELECTOR, "[data-test='password']")
boton = driver.find_element(By.XPATH, "//input[@type='submit']")

usuario.send_keys("standard_user")
clave.send_keys("secret_sauce")
boton.click()

productos = driver.find_elements(By.CLASS_NAME, "inventory_item")
print(len(productos), "productos")     # 6

# Comprobar que algo NO existe: find_elements devuelve lista vacía
errores = driver.find_elements(By.CSS_SELECTOR, "[data-test='error']")
assert len(errores) == 0

driver.quit()
`,
      },
    ],
    exercise: {
      statement: 'En https://the-internet.herokuapp.com/login inicia sesión con <code>tomsmith</code> / <code>SuperSecretPassword!</code> usando tres estrategias distintas (ID, CSS y XPath). Comprueba que el mensaje <code>#flash</code> contiene "You logged into a secure area!" y que la URL termina en <code>/secure</code>.',
      hint: 'El botón es <code>button[type=\'submit\']</code>. El texto del flash incluye también una "×", por eso usa <code>in</code> en lugar de <code>==</code>.',
      solution: `from selenium import webdriver
from selenium.webdriver.common.by import By

driver = webdriver.Chrome()
try:
    driver.get("https://the-internet.herokuapp.com/login")
    driver.find_element(By.ID, "username").send_keys("tomsmith")
    driver.find_element(By.CSS_SELECTOR, "input[name='password']").send_keys("SuperSecretPassword!")
    driver.find_element(By.XPATH, "//button[@type='submit']").click()

    flash = driver.find_element(By.ID, "flash").text
    assert "You logged into a secure area!" in flash
    assert driver.current_url.endswith("/secure")
finally:
    driver.quit()
`,
    },
    quiz: [
      { q: '¿Qué devuelve find_elements si no encuentra nada?', options: ['None', 'Lanza NoSuchElementException', 'Una lista vacía', 'False'], answer: 2, why: 'find_elements nunca lanza por "no encontrado"; devuelve [].' },
      { q: '¿Cuál es normalmente el localizador más estable?', options: ['XPath absoluto', 'ID o atributo data-test', 'Clase CSS autogenerada', 'Posición en la lista'], answer: 1, why: 'Los IDs y atributos de test no cambian cuando cambia el diseño.' },
      { q: '¿Qué XPath encuentra un botón con el texto exacto "Login"?', options: ["//button[@text='Login']", "//button[text()='Login']", "button:contains('Login')", "#Login"], answer: 1, why: "text() es la función de XPath; CSS no puede buscar por texto." },
      { q: '¿Qué hace el selector CSS "ul > li"?', options: ['Cualquier li dentro de ul a cualquier profundidad', 'Solo los li hijos directos de ul', 'El li siguiente al ul', 'El primer li'], answer: 1, why: '">" es hijo directo; el espacio es cualquier descendiente.' },
      { q: '¿Cómo lees lo que hay escrito en un input?', options: ['el.text', 'el.get_attribute("value")', 'el.value()', 'el.read()'], answer: 1, why: 'El texto de un input está en su atributo value; .text suele estar vacío.' },
    ],
  },

  // ───────────────────────── DÍA 3 ─────────────────────────
  {
    n: 3,
    title: 'Interacciones y esperas',
    minutes: 90,
    goals: [
      'Interactuar con formularios, desplegables y checkboxes',
      'Entender esperas implícitas vs explícitas (¡pregunta estrella!)',
      'Conocer las excepciones típicas y cómo resolverlas',
    ],
    sections: [
      {
        h: 'Interacciones básicas',
        html: `<ul>
<li><code>el.click()</code>, <code>el.send_keys("texto")</code>, <code>el.clear()</code>, <code>el.submit()</code></li>
<li>Teclas especiales: <code>from selenium.webdriver.common.keys import Keys</code> → <code>el.send_keys(Keys.ENTER)</code></li>
<li>Desplegables <code>&lt;select&gt;</code>: clase <code>Select</code> → <code>select_by_visible_text</code>, <code>select_by_value</code>, <code>select_by_index</code></li>
<li>Acciones avanzadas (hover, doble clic, arrastrar): <code>ActionChains</code></li>
<li>Navegación: <code>driver.back()</code>, <code>driver.forward()</code>, <code>driver.refresh()</code></li>
</ul>`,
      },
      {
        h: 'Esperas: el tema más preguntado',
        html: `<p>Las webs modernas cargan contenido de forma <strong>asíncrona</strong>. Si buscas un elemento antes de que exista → <code>NoSuchElementException</code>. Las esperas resuelven esto.</p>
<ul>
<li><strong><code>time.sleep(5)</code></strong> → espera fija. ❌ Mala práctica: lenta si sobra tiempo e insuficiente si falta. Genera tests <em>flaky</em> (inestables).</li>
<li><strong>Espera implícita</strong> <code>driver.implicitly_wait(10)</code> → se configura una vez; cada <code>find_element</code> reintenta hasta 10 s. Simple pero solo sirve para "que exista", no para "que sea visible/clicable".</li>
<li><strong>Espera explícita</strong> <code>WebDriverWait(driver, 10).until(EC.condición)</code> → espera una <strong>condición concreta</strong> para un elemento concreto. ✅ La recomendada.</li>
<li><strong>Fluent wait</strong>: espera explícita configurando el intervalo de sondeo (<code>poll_frequency</code>) y excepciones a ignorar.</li>
</ul>
<p class="warn">⚠️ No mezcles esperas implícitas y explícitas: los tiempos se pueden sumar de forma impredecible. La documentación oficial lo desaconseja.</p>
<p class="tip">💬 <em>"Uso esperas explícitas con expected_conditions, nunca sleep. Así el test espera lo justo y es más estable."</em></p>`,
      },
      {
        h: 'expected_conditions más usadas',
        html: `<ul>
<li><code>EC.presence_of_element_located(loc)</code> → está en el DOM (puede no verse)</li>
<li><code>EC.visibility_of_element_located(loc)</code> → está y es visible</li>
<li><code>EC.element_to_be_clickable(loc)</code> → visible y habilitado</li>
<li><code>EC.text_to_be_present_in_element(loc, "texto")</code></li>
<li><code>EC.invisibility_of_element_located(loc)</code> → p. ej. esperar a que desaparezca un spinner</li>
<li><code>EC.url_contains("/secure")</code>, <code>EC.title_is("...")</code></li>
<li><code>EC.alert_is_present()</code>, <code>EC.frame_to_be_available_and_switch_to_it(loc)</code></li>
</ul>
<p><code>loc</code> es una tupla: <code>(By.ID, "finish")</code>.</p>`,
      },
      {
        h: 'Excepciones típicas',
        html: `<table>
<tr><td><code>NoSuchElementException</code></td><td>No lo encuentra. → Revisa el localizador o añade espera explícita.</td></tr>
<tr><td><code>TimeoutException</code></td><td>La espera explícita se agotó.</td></tr>
<tr><td><code>StaleElementReferenceException</code></td><td>El elemento ya no está en el DOM (la página se recargó o se re-renderizó). → Vuelve a buscarlo justo antes de usarlo.</td></tr>
<tr><td><code>ElementClickInterceptedException</code></td><td>Otro elemento lo tapa (un modal, un banner). → Espera a que desaparezca o haz scroll.</td></tr>
<tr><td><code>ElementNotInteractableException</code></td><td>Existe pero no se puede usar (oculto, deshabilitado).</td></tr>
</table>`,
      },
    ],
    code: [
      {
        title: 'Espera explícita: contenido que aparece tarde',
        py: `from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

driver = webdriver.Chrome()
wait = WebDriverWait(driver, 10)

driver.get("https://the-internet.herokuapp.com/dynamic_loading/1")
driver.find_element(By.CSS_SELECTOR, "#start button").click()

# Espera hasta 10 s a que el texto sea VISIBLE (está oculto desde el principio)
finish = wait.until(EC.visibility_of_element_located((By.ID, "finish")))
assert finish.text == "Hello World!"

driver.quit()
`,
      },
      {
        title: 'Desplegables, checkboxes y teclas',
        py: `from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.support.ui import Select

driver = webdriver.Chrome()

driver.get("https://the-internet.herokuapp.com/dropdown")
select = Select(driver.find_element(By.ID, "dropdown"))
select.select_by_visible_text("Option 2")
assert select.first_selected_option.text == "Option 2"

driver.get("https://the-internet.herokuapp.com/checkboxes")
casillas = driver.find_elements(By.CSS_SELECTOR, "#checkboxes input")
if not casillas[0].is_selected():
    casillas[0].click()
assert casillas[0].is_selected()

driver.get("https://the-internet.herokuapp.com/key_presses")
driver.find_element(By.ID, "target").send_keys(Keys.ENTER)
assert "ENTER" in driver.find_element(By.ID, "result").text

driver.quit()
`,
      },
    ],
    exercise: {
      statement: 'En https://the-internet.herokuapp.com/dynamic_loading/2 pulsa "Start" y espera (sin <code>sleep</code>) a que aparezca "Hello World!". Después, en https://the-internet.herokuapp.com/dynamic_controls pulsa "Remove" y espera a que el checkbox desaparezca y aparezca el mensaje "It\'s gone!".',
      hint: 'En el ejemplo 2 el elemento <code>#finish</code> no existe al principio: <code>presence</code> o <code>visibility</code> sirven. Para el segundo, usa <code>invisibility_of_element_located</code> sobre <code>#checkbox</code> y <code>text_to_be_present_in_element</code> sobre <code>#message</code>.',
      solution: `from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

driver = webdriver.Chrome()
wait = WebDriverWait(driver, 10)
try:
    driver.get("https://the-internet.herokuapp.com/dynamic_loading/2")
    driver.find_element(By.CSS_SELECTOR, "#start button").click()
    finish = wait.until(EC.visibility_of_element_located((By.ID, "finish")))
    assert finish.text == "Hello World!"

    driver.get("https://the-internet.herokuapp.com/dynamic_controls")
    driver.find_element(By.XPATH, "//button[text()='Remove']").click()
    wait.until(EC.invisibility_of_element_located((By.ID, "checkbox")))
    assert wait.until(EC.text_to_be_present_in_element((By.ID, "message"), "It's gone!"))
finally:
    driver.quit()
`,
    },
    quiz: [
      { q: '¿Por qué time.sleep() es mala práctica?', options: ['Porque no existe en Python 3', 'Espera un tiempo fijo: lento si sobra, falla si falta', 'Porque bloquea el navegador', 'Porque Selenium lo ignora'], answer: 1, why: 'Provoca tests lentos y flaky. Las esperas explícitas esperan lo justo.' },
      { q: '¿Qué condición usarías antes de hacer clic en un botón que tarda en habilitarse?', options: ['presence_of_element_located', 'element_to_be_clickable', 'title_is', 'alert_is_present'], answer: 1, why: 'clickable = visible + habilitado.' },
      { q: 'Diferencia entre presence y visibility:', options: ['Son iguales', 'presence = en el DOM; visibility = en el DOM y visible', 'visibility es más rápida', 'presence solo funciona con ID'], answer: 1, why: 'Un elemento puede existir en el DOM pero estar oculto (display:none).' },
      { q: '¿Qué significa StaleElementReferenceException?', options: ['El localizador es incorrecto', 'El elemento que guardaste ya no está en el DOM', 'El navegador se cerró', 'Se agotó el tiempo'], answer: 1, why: 'La página cambió/recargó; vuelve a buscar el elemento.' },
      { q: '¿Se recomienda mezclar implícitas y explícitas?', options: ['Sí, siempre', 'No, los tiempos pueden sumarse de forma impredecible', 'Solo en Firefox', 'Es obligatorio'], answer: 1, why: 'La documentación de Selenium desaconseja mezclarlas.' },
      { q: '¿Qué clase usas para un <select>?', options: ['Dropdown', 'Select', 'ActionChains', 'Options'], answer: 1, why: 'selenium.webdriver.support.ui.Select' },
    ],
  },

  // ───────────────────────── DÍA 4 ─────────────────────────
  {
    n: 4,
    title: 'pytest: tests de verdad',
    minutes: 85,
    goals: [
      'Escribir tests que pytest descubre y ejecuta',
      'Usar fixtures y conftest.py para el driver (setup/teardown)',
      'Parametrizar tests y usar marcadores',
    ],
    sections: [
      {
        h: 'Reglas de pytest',
        html: `<ul>
<li>Archivos <code>test_*.py</code> (o <code>*_test.py</code>), funciones <code>test_*</code>, clases <code>Test*</code> (sin <code>__init__</code>).</li>
<li>Se comprueba con <code>assert</code> normal; si falla, pytest muestra los valores.</li>
<li>Ejecutar: <code>pytest</code> · detallado <code>pytest -v</code> · uno solo <code>pytest test_login.py::test_ok</code> · por nombre <code>pytest -k login</code> · parar al primer fallo <code>pytest -x</code> · ver prints <code>pytest -s</code></li>
</ul>`,
      },
      {
        h: 'Fixtures: preparar y limpiar',
        html: `<p>Una <strong>fixture</strong> es una función con <code>@pytest.fixture</code> que prepara algo (p. ej. abrir el navegador) y lo entrega al test que la pide <em>por nombre de parámetro</em>.</p>
<p>Con <code>yield</code>: lo de antes es el <strong>setup</strong>, lo de después el <strong>teardown</strong> (se ejecuta aunque el test falle).</p>
<p><strong>scope</strong>: <code>function</code> (por defecto, una por test), <code>class</code>, <code>module</code>, <code>session</code> (una para toda la ejecución).</p>
<p>Las fixtures compartidas van en <strong><code>conftest.py</code></strong>: pytest lo carga solo, sin imports.</p>
<p class="tip">💬 <em>"Prefiero un navegador nuevo por test (scope function) para que los tests sean independientes, aunque sea algo más lento."</em></p>`,
      },
      {
        h: 'Parametrize y marcadores',
        html: `<ul>
<li><code>@pytest.mark.parametrize("usuario,clave", [...])</code> → el mismo test con varios datos (<em>data-driven testing</em>).</li>
<li>Marcadores propios: <code>@pytest.mark.smoke</code> y luego <code>pytest -m smoke</code>. Regístralos en <code>pytest.ini</code>.</li>
<li><code>@pytest.mark.skip(reason=...)</code>, <code>@pytest.mark.xfail</code> (fallo esperado).</li>
<li>Plugins útiles: <code>pytest-html</code> (informe HTML), <code>pytest-xdist</code> (<code>pytest -n 4</code>, en paralelo), <code>pytest-rerunfailures</code>.</li>
</ul>`,
      },
      {
        h: 'Estructura típica',
        html: `<pre class="tree">selenium-practica/
├── conftest.py        ← fixture driver
├── pytest.ini         ← configuración y marcadores
└── tests/
    ├── test_login.py
    └── test_carrito.py</pre>`,
      },
    ],
    code: [
      {
        title: 'conftest.py con fixture del driver',
        py: `# conftest.py
import pytest
from selenium import webdriver


@pytest.fixture
def driver():
    options = webdriver.ChromeOptions()
    options.add_argument("--window-size=1280,900")
    # options.add_argument("--headless=new")   # sin ventana (CI)
    drv = webdriver.Chrome(options=options)
    drv.implicitly_wait(0)                    # usamos solo esperas explícitas
    yield drv                                 # aquí se ejecuta el test
    drv.quit()                                # teardown: siempre se ejecuta
`,
      },
      {
        title: 'test_login.py con parametrize',
        py: `# tests/test_login.py
import pytest
from selenium.webdriver.common.by import By

URL = "https://www.saucedemo.com"


def login(driver, usuario, clave):
    driver.get(URL)
    driver.find_element(By.ID, "user-name").send_keys(usuario)
    driver.find_element(By.ID, "password").send_keys(clave)
    driver.find_element(By.ID, "login-button").click()


@pytest.mark.smoke
def test_login_correcto(driver):
    login(driver, "standard_user", "secret_sauce")
    assert "inventory" in driver.current_url


@pytest.mark.parametrize(
    "usuario, clave, mensaje",
    [
        ("locked_out_user", "secret_sauce", "locked out"),
        ("standard_user", "mala", "do not match"),
        ("", "", "Username is required"),
    ],
)
def test_login_incorrecto(driver, usuario, clave, mensaje):
    login(driver, usuario, clave)
    error = driver.find_element(By.CSS_SELECTOR, "[data-test='error']")
    assert mensaje in error.text
`,
      },
      {
        title: 'pytest.ini',
        lang: 'ini',
        py: `[pytest]
testpaths = tests
markers =
    smoke: pruebas rápidas y críticas
    regression: suite completa
`,
      },
    ],
    exercise: {
      statement: 'Crea <code>conftest.py</code> con la fixture <code>driver</code> y un <code>tests/test_carrito.py</code> con un test que: inicia sesión en saucedemo, añade la mochila ("Sauce Labs Backpack") al carrito y comprueba que el contador del carrito muestra "1". Ejecútalo con <code>pytest -v</code>.',
      hint: 'El botón tiene <code>id="add-to-cart-sauce-labs-backpack"</code> y el contador es <code>.shopping_cart_badge</code>.',
      solution: `# tests/test_carrito.py
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC


def test_anadir_mochila(driver):
    driver.get("https://www.saucedemo.com")
    driver.find_element(By.ID, "user-name").send_keys("standard_user")
    driver.find_element(By.ID, "password").send_keys("secret_sauce")
    driver.find_element(By.ID, "login-button").click()

    driver.find_element(By.ID, "add-to-cart-sauce-labs-backpack").click()

    badge = WebDriverWait(driver, 5).until(
        EC.visibility_of_element_located((By.CLASS_NAME, "shopping_cart_badge"))
    )
    assert badge.text == "1"
`,
    },
    quiz: [
      { q: '¿Cómo recibe un test una fixture?', options: ['Importándola', 'Poniendo su nombre como parámetro del test', 'Con @use_fixture', 'Llamándola dentro del test'], answer: 1, why: 'pytest inyecta la fixture por el nombre del parámetro.' },
      { q: 'En una fixture con yield, ¿cuándo se ejecuta lo que hay después del yield?', options: ['Nunca', 'Antes del test', 'Después del test, aunque falle', 'Solo si el test pasa'], answer: 2, why: 'Es el teardown: ideal para driver.quit().' },
      { q: '¿Para qué sirve conftest.py?', options: ['Guardar contraseñas', 'Compartir fixtures entre archivos de test sin importarlas', 'Configurar Chrome', 'Generar informes'], answer: 1, why: 'pytest lo descubre automáticamente.' },
      { q: '¿Qué hace @pytest.mark.parametrize?', options: ['Ejecuta el test en paralelo', 'Ejecuta el mismo test con distintos datos', 'Salta el test', 'Marca el test como lento'], answer: 1, why: 'Es la base del data-driven testing.' },
      { q: '¿Qué comando ejecuta solo los tests marcados como smoke?', options: ['pytest -k smoke', 'pytest -m smoke', 'pytest --smoke', 'pytest smoke'], answer: 1, why: '-m filtra por marcador; -k filtra por nombre.' },
    ],
  },

  // ───────────────────────── DÍA 5 ─────────────────────────
  {
    n: 5,
    title: 'Page Object Model (POM)',
    minutes: 80,
    goals: [
      'Explicar qué es POM y por qué se usa',
      'Escribir una BasePage y Page Objects',
      'Organizar un proyecto de automatización mantenible',
    ],
    sections: [
      {
        h: '¿Qué es POM?',
        html: `<p>El <strong>Page Object Model</strong> es un patrón de diseño: cada página (o componente) de la web es una <strong>clase</strong> que contiene sus <strong>localizadores</strong> y sus <strong>acciones</strong> (<code>login()</code>, <code>add_to_cart()</code>...).</p>
<p>Los tests usan esas clases y <strong>no tocan localizadores directamente</strong>.</p>
<p><strong>Ventajas</strong> (respuesta de entrevista):</p>
<ul>
<li><strong>Mantenibilidad</strong>: si cambia un botón, lo corriges en un solo sitio.</li>
<li><strong>Reutilización</strong>: el mismo <code>login()</code> en 50 tests.</li>
<li><strong>Legibilidad</strong>: el test se lee como un caso de prueba.</li>
<li>Separa <strong>qué</strong> se prueba (test) de <strong>cómo</strong> se interactúa (página).</li>
</ul>
<p class="tip">💬 <em>"Los asserts van en los tests, no en los Page Objects. La página solo sabe interactuar y devolver información."</em></p>`,
      },
      {
        h: 'BasePage',
        html: `<p>Una clase base con lo común: el driver, la espera y métodos envoltorio (<code>click</code>, <code>type</code>, <code>text_of</code>) que ya incluyen espera explícita. Así ningún test se olvida de esperar.</p>
<p>Las acciones que llevan a otra página pueden <strong>devolver el Page Object siguiente</strong> (p. ej. <code>login()</code> devuelve <code>InventoryPage</code>): es el estilo <em>fluent</em>.</p>`,
      },
      {
        h: 'Estructura con POM',
        html: `<pre class="tree">proyecto/
├── conftest.py
├── pages/
│   ├── base_page.py
│   ├── login_page.py
│   └── inventory_page.py
├── tests/
│   └── test_compra.py
└── data/              ← datos de prueba (opcional)</pre>
<p>Otros patrones que pueden salir: <strong>Page Factory</strong> (más de Java), <strong>Screenplay</strong>, <strong>BDD</strong> con <code>behave</code> o <code>pytest-bdd</code> (escenarios en Gherkin: <em>Given / When / Then</em>).</p>`,
      },
    ],
    code: [
      {
        title: 'pages/base_page.py',
        py: `from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC


class BasePage:
    def __init__(self, driver, timeout=10):
        self.driver = driver
        self.wait = WebDriverWait(driver, timeout)

    def open(self, url):
        self.driver.get(url)

    def find(self, locator):
        return self.wait.until(EC.visibility_of_element_located(locator))

    def click(self, locator):
        self.wait.until(EC.element_to_be_clickable(locator)).click()

    def type(self, locator, text):
        el = self.find(locator)
        el.clear()
        el.send_keys(text)

    def text_of(self, locator):
        return self.find(locator).text
`,
      },
      {
        title: 'pages/login_page.py e inventory_page.py',
        py: `from selenium.webdriver.common.by import By
from pages.base_page import BasePage


class LoginPage(BasePage):
    URL = "https://www.saucedemo.com"
    USER = (By.ID, "user-name")
    PASSWORD = (By.ID, "password")
    SUBMIT = (By.ID, "login-button")
    ERROR = (By.CSS_SELECTOR, "[data-test='error']")

    def load(self):
        self.open(self.URL)
        return self

    def login(self, user, password):
        self.type(self.USER, user)
        self.type(self.PASSWORD, password)
        self.click(self.SUBMIT)
        return InventoryPage(self.driver)

    def error_message(self):
        return self.text_of(self.ERROR)


class InventoryPage(BasePage):
    TITLE = (By.CLASS_NAME, "title")
    BADGE = (By.CLASS_NAME, "shopping_cart_badge")

    def title(self):
        return self.text_of(self.TITLE)

    def add_to_cart(self, product_id):
        self.click((By.ID, f"add-to-cart-{product_id}"))

    def cart_count(self):
        return int(self.text_of(self.BADGE))
`,
      },
      {
        title: 'tests/test_compra.py',
        py: `from pages.login_page import LoginPage


def test_login_y_carrito(driver):
    inventory = LoginPage(driver).load().login("standard_user", "secret_sauce")
    assert inventory.title() == "Products"

    inventory.add_to_cart("sauce-labs-backpack")
    inventory.add_to_cart("sauce-labs-bike-light")
    assert inventory.cart_count() == 2


def test_usuario_bloqueado(driver):
    page = LoginPage(driver).load()
    page.login("locked_out_user", "secret_sauce")
    assert "locked out" in page.error_message()
`,
      },
    ],
    exercise: {
      statement: 'Añade un <code>CartPage</code> con un método <code>items()</code> que devuelva la lista de nombres de productos del carrito. Añade a <code>InventoryPage</code> un método <code>go_to_cart()</code> que haga clic en el icono del carrito y devuelva un <code>CartPage</code>. Escribe un test que añada 2 productos y compruebe sus nombres en el carrito.',
      hint: 'Icono del carrito: <code>.shopping_cart_link</code>. Nombres en el carrito: <code>.inventory_item_name</code>. Para varios elementos usa <code>self.driver.find_elements</code>.',
      solution: `from selenium.webdriver.common.by import By
from pages.base_page import BasePage
from pages.login_page import LoginPage


class CartPage(BasePage):
    ITEM_NAMES = (By.CLASS_NAME, "inventory_item_name")

    def items(self):
        self.find(self.ITEM_NAMES)  # espera a que haya al menos uno
        return [el.text for el in self.driver.find_elements(*self.ITEM_NAMES)]


# En InventoryPage:
#     CART = (By.CLASS_NAME, "shopping_cart_link")
#     def go_to_cart(self):
#         self.click(self.CART)
#         return CartPage(self.driver)


def test_productos_en_carrito(driver):
    inventory = LoginPage(driver).load().login("standard_user", "secret_sauce")
    inventory.add_to_cart("sauce-labs-backpack")
    inventory.add_to_cart("sauce-labs-bike-light")
    cart = inventory.go_to_cart()
    assert cart.items() == ["Sauce Labs Backpack", "Sauce Labs Bike Light"]
`,
    },
    quiz: [
      { q: '¿Principal ventaja de POM?', options: ['Tests más rápidos', 'Mantenibilidad: los localizadores están en un solo sitio', 'No necesita esperas', 'Elimina la necesidad de pytest'], answer: 1, why: 'Si cambia la UI, solo tocas el Page Object.' },
      { q: '¿Dónde deberían ir los asserts?', options: ['En los Page Objects', 'En los tests', 'En conftest.py', 'En BasePage'], answer: 1, why: 'La página interactúa; el test verifica.' },
      { q: '¿Qué suele devolver login() en estilo fluent?', options: ['True/False', 'El Page Object de la página siguiente', 'El driver', 'Nada'], answer: 1, why: 'Permite encadenar: LoginPage(d).load().login(...).title()' },
      { q: 'En "find_elements(*self.ITEM_NAMES)", ¿qué hace el asterisco?', options: ['Multiplica', 'Desempaqueta la tupla (By, valor) en dos argumentos', 'Busca todos', 'Es un comodín CSS'], answer: 1, why: 'find_elements espera dos argumentos, no una tupla.' },
    ],
  },

  // ───────────────────────── DÍA 6 ─────────────────────────
  {
    n: 6,
    title: 'Casos avanzados y fundamentos de QA',
    minutes: 90,
    goals: [
      'Manejar alerts, iframes, ventanas, capturas y JavaScript',
      'Saber hablar de headless, Grid y CI',
      'Repasar teoría de QA que también preguntan',
    ],
    sections: [
      {
        h: 'Alerts, iframes y ventanas',
        html: `<ul>
<li><strong>Alerts JS</strong>: <code>alert = driver.switch_to.alert</code> → <code>alert.text</code>, <code>alert.accept()</code>, <code>alert.dismiss()</code>, <code>alert.send_keys()</code>.</li>
<li><strong>iframes</strong>: hay que "entrar": <code>driver.switch_to.frame(elemento_o_id)</code>; salir con <code>driver.switch_to.default_content()</code>. Si no entras, no encuentras nada dentro.</li>
<li><strong>Ventanas/pestañas</strong>: <code>driver.window_handles</code> (lista), <code>driver.current_window_handle</code>, <code>driver.switch_to.window(handle)</code>. Selenium 4: <code>driver.switch_to.new_window("tab")</code>.</li>
</ul>`,
      },
      {
        h: 'Capturas, JavaScript y scroll',
        html: `<ul>
<li>Captura: <code>driver.save_screenshot("fallo.png")</code> o <code>el.screenshot("el.png")</code>. Típico: capturar automáticamente cuando un test falla (hook en conftest).</li>
<li>JavaScript: <code>driver.execute_script("return document.title")</code>. Scroll: <code>driver.execute_script("arguments[0].scrollIntoView();", el)</code>.</li>
<li>Hacer clic con JS salta la validación de "clicable": úsalo solo como último recurso.</li>
</ul>`,
      },
      {
        h: 'Headless, Grid, CI y novedades de Selenium 4',
        html: `<ul>
<li><strong>Headless</strong>: navegador sin ventana (<code>--headless=new</code>). Más rápido, imprescindible en servidores de CI.</li>
<li><strong>Selenium Grid</strong>: un <em>hub</em> reparte tests entre <em>nodos</em> (máquinas/navegadores). Para paralelizar y probar varios navegadores. Se usa <code>webdriver.Remote(command_executor=URL, options=...)</code>. Alternativas en la nube: BrowserStack, Sauce Labs.</li>
<li><strong>CI/CD</strong>: los tests se ejecutan solos en cada cambio (GitHub Actions, Jenkins, GitLab CI, Azure DevOps), normalmente en headless y con informe.</li>
<li><strong>Selenium 4</strong>: W3C por defecto, Selenium Manager, <strong>relative locators</strong> (<code>locate_with(By.TAG_NAME, "input").below(el)</code>), acceso a Chrome DevTools (CDP/BiDi), <code>new_window</code>.</li>
</ul>`,
      },
      {
        h: 'Fundamentos de QA (también caen)',
        html: `<ul>
<li><strong>Pirámide de testing</strong>: muchos tests unitarios (rápidos, baratos) → menos de integración/API → pocos de UI/E2E (lentos, frágiles). Selenium está en la punta.</li>
<li><strong>Tipos</strong>: funcional / no funcional (rendimiento, seguridad, usabilidad); <strong>smoke</strong> (lo crítico funciona), <strong>sanity</strong> (comprobación rápida tras un cambio), <strong>regresión</strong> (lo que funcionaba sigue funcionando).</li>
<li><strong>Caja negra</strong> (sin ver código) vs <strong>caja blanca</strong>.</li>
<li><strong>Técnicas</strong>: particiones de equivalencia, valores límite (si se aceptan 18–65, prueba 17, 18, 65, 66).</li>
<li><strong>Caso de prueba</strong>: ID, título, precondiciones, pasos, datos, resultado esperado.</li>
<li><strong>Bug report</strong>: título claro, entorno, pasos para reproducir, resultado esperado vs obtenido, evidencias (captura/log), severidad y prioridad.</li>
<li><strong>Severidad</strong> (impacto técnico) vs <strong>prioridad</strong> (urgencia de negocio).</li>
<li><strong>¿Qué automatizar?</strong> Lo repetitivo, estable y crítico (regresión, smoke). No: lo que cambia mucho, lo exploratorio, lo que se ejecuta una vez.</li>
<li><strong>Test flaky</strong>: pasa y falla sin cambios. Causas: esperas mal hechas, dependencia entre tests, datos compartidos, entorno.</li>
</ul>`,
      },
    ],
    code: [
      {
        title: 'Alerts, iframes y ventanas',
        py: `from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

driver = webdriver.Chrome()
wait = WebDriverWait(driver, 10)

# Alert
driver.get("https://the-internet.herokuapp.com/javascript_alerts")
driver.find_element(By.XPATH, "//button[text()='Click for JS Confirm']").click()
alert = wait.until(EC.alert_is_present())
print(alert.text)            # I am a JS Confirm
alert.dismiss()
assert driver.find_element(By.ID, "result").text == "You clicked: Cancel"

# iframe
driver.get("https://the-internet.herokuapp.com/iframe")
wait.until(EC.frame_to_be_available_and_switch_to_it((By.ID, "mce_0_ifr")))
print(driver.find_element(By.ID, "tinymce").text)
driver.switch_to.default_content()

# Nueva ventana
driver.get("https://the-internet.herokuapp.com/windows")
original = driver.current_window_handle
driver.find_element(By.LINK_TEXT, "Click Here").click()
wait.until(EC.number_of_windows_to_be(2))
for handle in driver.window_handles:
    if handle != original:
        driver.switch_to.window(handle)
assert driver.find_element(By.TAG_NAME, "h3").text == "New Window"
driver.close()
driver.switch_to.window(original)

driver.quit()
`,
      },
      {
        title: 'Captura automática si falla un test (conftest.py)',
        py: `# conftest.py  (añadir junto a la fixture driver)
import pytest


@pytest.hookimpl(hookwrapper=True)
def pytest_runtest_makereport(item, call):
    outcome = yield
    report = outcome.get_result()
    if report.when == "call" and report.failed:
        driver = item.funcargs.get("driver")
        if driver:
            driver.save_screenshot(f"fallo_{item.name}.png")
`,
      },
      {
        title: 'Headless y Grid',
        py: `from selenium import webdriver

options = webdriver.ChromeOptions()
options.add_argument("--headless=new")
options.add_argument("--window-size=1920,1080")

local = webdriver.Chrome(options=options)
local.quit()

# Contra un Selenium Grid (p. ej. en Docker en localhost:4444)
# remoto = webdriver.Remote(command_executor="http://localhost:4444", options=options)
`,
      },
    ],
    exercise: {
      statement: 'En https://the-internet.herokuapp.com/javascript_alerts pulsa "Click for JS Prompt", escribe "Raquel" en el prompt, acéptalo y comprueba que el resultado es "You entered: Raquel". Después, escribe en papel (o en notas) un <strong>bug report</strong> inventado para saucedemo con todos sus campos.',
      hint: 'Usa <code>EC.alert_is_present()</code>, luego <code>alert.send_keys("Raquel")</code> y <code>alert.accept()</code>.',
      solution: `from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

driver = webdriver.Chrome()
try:
    driver.get("https://the-internet.herokuapp.com/javascript_alerts")
    driver.find_element(By.XPATH, "//button[text()='Click for JS Prompt']").click()
    alert = WebDriverWait(driver, 5).until(EC.alert_is_present())
    alert.send_keys("Raquel")
    alert.accept()
    assert driver.find_element(By.ID, "result").text == "You entered: Raquel"
finally:
    driver.quit()

# Bug report de ejemplo:
# Título: El carrito no se vacía tras completar la compra con problem_user
# Entorno: Chrome 131, Windows 11, https://www.saucedemo.com
# Pasos: 1) Login problem_user  2) Añadir mochila  3) Checkout completo
# Esperado: contador del carrito vacío.  Obtenido: muestra "1".
# Evidencias: captura adjunta.  Severidad: media.  Prioridad: alta.
`,
    },
    quiz: [
      { q: '¿Qué tienes que hacer antes de buscar un elemento dentro de un iframe?', options: ['Nada', 'driver.switch_to.frame(...)', 'Recargar la página', 'Usar XPath absoluto'], answer: 1, why: 'Cada iframe es un documento distinto; hay que entrar y luego salir con default_content().' },
      { q: '¿Para qué sirve Selenium Grid?', options: ['Grabar tests', 'Ejecutar tests en paralelo en varias máquinas/navegadores', 'Generar localizadores', 'Hacer tests de API'], answer: 1, why: 'Hub + nodos; también lo ofrecen servicios en la nube.' },
      { q: 'Según la pirámide de testing, ¿de qué tipo debería haber MENOS?', options: ['Unitarios', 'Integración', 'UI / E2E', 'Todos igual'], answer: 2, why: 'Son los más lentos, caros y frágiles.' },
      { q: 'Un bug que rompe una pantalla que casi nadie usa tiene...', options: ['Severidad alta, prioridad posiblemente baja', 'Severidad baja, prioridad alta', 'Ambas siempre altas', 'No es un bug'], answer: 0, why: 'Severidad = impacto técnico; prioridad = urgencia de negocio.' },
      { q: '¿Qué es un test flaky?', options: ['Un test que siempre falla', 'Un test que a veces pasa y a veces falla sin cambios en el código', 'Un test sin asserts', 'Un test manual'], answer: 1, why: 'Suele deberse a esperas mal hechas o dependencia entre tests.' },
    ],
  },

  // ───────────────────────── DÍA 7 ─────────────────────────
  {
    n: 7,
    title: 'Simulacro de entrevista',
    minutes: 90,
    goals: [
      'Practicar respuestas en voz alta',
      'Resolver un ejercicio de código en directo explicando lo que haces',
      'Preparar tus propias preguntas para el entrevistador',
    ],
    sections: [
      {
        h: 'Cómo usar este día',
        html: `<ol>
<li><strong>30 min</strong> → ve a <a href="#/preguntas">Preguntas</a>, filtra "Repasar" y contesta <em>en voz alta</em> antes de mirar la respuesta.</li>
<li><strong>40 min</strong> → haz el ejercicio de abajo con cronómetro, explicando en voz alta lo que haces (así suele ser el <em>live coding</em>).</li>
<li><strong>20 min</strong> → prepara tu presentación y tus preguntas.</li>
</ol>`,
      },
      {
        h: 'Tu presentación (60–90 s)',
        html: `<p>Estructura: <strong>quién eres</strong> → <strong>experiencia relevante</strong> → <strong>qué has hecho con testing/automatización</strong> (aunque sea esta semana: <em>"he montado una suite con pytest y Page Object Model contra una tienda de prueba"</em>) → <strong>por qué te interesa el puesto</strong>.</p>
<p>Si te preguntan algo que no sabes: <em>"No lo he usado todavía, pero entiendo que sirve para X; lo investigaría así..."</em>. Es mucho mejor que inventar.</p>`,
      },
      {
        h: 'Método STAR para preguntas de experiencia',
        html: `<p><strong>S</strong>ituación → <strong>T</strong>area → <strong>A</strong>cción (lo que hiciste tú) → <strong>R</strong>esultado (con un dato si puedes).</p>
<p>Prepara 2 historias: <em>un bug importante que encontraste</em> y <em>una vez que mejoraste un proceso</em>.</p>`,
      },
      {
        h: 'Preguntas para hacerles tú',
        html: `<ul>
<li>¿Qué proporción de pruebas es manual y cuánta automatizada? ¿Qué queréis automatizar primero?</li>
<li>¿Los tests se ejecutan en CI? ¿Con qué herramienta?</li>
<li>¿Cómo colaboran QA y desarrollo? ¿QA participa en el refinamiento de historias?</li>
<li>¿Qué framework/estructura usáis (pytest, POM, BDD)?</li>
<li>¿Cómo sería el éxito en este puesto en los primeros 3 meses?</li>
</ul>`,
      },
    ],
    code: [
      {
        title: 'Plantilla para live coding (memorízala)',
        py: `import pytest
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC


@pytest.fixture
def driver():
    drv = webdriver.Chrome()
    yield drv
    drv.quit()


def test_algo(driver):
    wait = WebDriverWait(driver, 10)
    driver.get("https://...")
    wait.until(EC.element_to_be_clickable((By.ID, "boton"))).click()
    texto = wait.until(EC.visibility_of_element_located((By.ID, "resultado"))).text
    assert texto == "esperado"
`,
      },
    ],
    exercise: {
      statement: '<strong>Live coding (40 min):</strong> automatiza en saucedemo el flujo completo de compra: login → añadir "Sauce Labs Backpack" → carrito → Checkout → rellenar nombre, apellido y código postal → Continue → Finish. Comprueba que aparece "Thank you for your order!". Hazlo con pytest y, si te da tiempo, con Page Objects.',
      hint: 'IDs útiles: <code>checkout</code>, <code>first-name</code>, <code>last-name</code>, <code>postal-code</code>, <code>continue</code>, <code>finish</code>; mensaje final en <code>.complete-header</code>.',
      solution: `from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC


def test_compra_completa(driver):
    wait = WebDriverWait(driver, 10)

    def click(by, value):
        wait.until(EC.element_to_be_clickable((by, value))).click()

    def type_(by, value, text):
        wait.until(EC.visibility_of_element_located((by, value))).send_keys(text)

    driver.get("https://www.saucedemo.com")
    type_(By.ID, "user-name", "standard_user")
    type_(By.ID, "password", "secret_sauce")
    click(By.ID, "login-button")

    click(By.ID, "add-to-cart-sauce-labs-backpack")
    click(By.CLASS_NAME, "shopping_cart_link")
    click(By.ID, "checkout")

    type_(By.ID, "first-name", "Raquel")
    type_(By.ID, "last-name", "Prueba")
    type_(By.ID, "postal-code", "28001")
    click(By.ID, "continue")
    click(By.ID, "finish")

    header = wait.until(EC.visibility_of_element_located((By.CLASS_NAME, "complete-header")))
    assert header.text == "Thank you for your order!"
`,
    },
    quiz: [
      { q: 'Te preguntan por una herramienta que no conoces. ¿Qué haces?', options: ['Inventas que la has usado', 'Dices que no la has usado, explicas lo que entiendes y cómo la aprenderías', 'Cambias de tema', 'Dices "no sé" y nada más'], answer: 1, why: 'Honestidad + capacidad de aprender es lo que buscan.' },
      { q: '¿Qué significa la A de STAR?', options: ['Análisis', 'Acción: lo que hiciste tú', 'Automatización', 'Assert'], answer: 1, why: 'Situación, Tarea, Acción, Resultado.' },
      { q: 'En un live coding, lo más importante es...', options: ['Escribir rápido sin hablar', 'Explicar en voz alta tu razonamiento mientras programas', 'Que compile a la primera', 'Usar el máximo de librerías'], answer: 1, why: 'Evalúan cómo piensas, no solo el resultado.' },
      { q: '¿Qué espera usarías antes de leer el texto final de la compra?', options: ['time.sleep(3)', 'visibility_of_element_located', 'implicitly_wait(0)', 'Ninguna'], answer: 1, why: 'Hay que esperar a que el texto sea visible.' },
    ],
  },
];
