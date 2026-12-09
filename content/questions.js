// Banco de preguntas de entrevista con respuesta modelo (corta, para decir en voz alta).
export const TOPICS = ['Selenium', 'Localizadores', 'Esperas', 'pytest', 'POM', 'Python', 'Avanzado', 'QA'];

const q = (id, topic, question, a) => ({ id, topic, q: question, a });

export const QUESTIONS = [
  // Selenium
  q('s1', 'Selenium', '¿Qué es Selenium y cuáles son sus componentes?', 'Es un conjunto de herramientas para automatizar navegadores. <strong>WebDriver</strong> (la librería para controlar el navegador desde código), <strong>Grid</strong> (ejecución distribuida y en paralelo) e <strong>IDE</strong> (grabar y reproducir en el navegador).'),
  q('s2', 'Selenium', '¿Cómo funciona WebDriver por dentro?', 'El código usa la librería cliente, que envía comandos HTTP siguiendo el estándar <strong>W3C WebDriver</strong> al driver del navegador (chromedriver, geckodriver...), y este controla el navegador real.'),
  q('s3', 'Selenium', '¿Qué novedades trajo Selenium 4?', 'Protocolo W3C por defecto, <strong>Selenium Manager</strong> (gestiona drivers solo), <strong>relative locators</strong> (above, below, near...), acceso a Chrome DevTools/BiDi, <code>new_window()</code> y un Grid renovado. También se eliminó <code>find_element_by_*</code>.'),
  q('s4', 'Selenium', 'Diferencia entre driver.close() y driver.quit()', '<code>close()</code> cierra la ventana o pestaña actual. <code>quit()</code> cierra todas y termina la sesión del driver. Al final de un test, <code>quit()</code>.'),
  q('s5', 'Selenium', 'Diferencia entre find_element y find_elements', '<code>find_element</code> devuelve el primer elemento o lanza <code>NoSuchElementException</code>. <code>find_elements</code> devuelve una lista, vacía si no hay coincidencias, sin lanzar error.'),
  q('s6', 'Selenium', '¿Qué limitaciones tiene Selenium?', 'Solo web (no apps de escritorio; para móvil se usa Appium), no tiene asserts ni informes propios, no gestiona CAPTCHAs ni 2FA, los tests de UI son más lentos y frágiles que los unitarios y requiere programar.'),
  q('s7', 'Selenium', '¿Qué navegadores soporta?', 'Chrome, Firefox, Edge y Safari (con safaridriver). Cada uno con su driver; Selenium Manager los descarga automáticamente.'),
  q('s8', 'Selenium', '¿Qué alternativas a Selenium conoces?', '<strong>Playwright</strong> y <strong>Cypress</strong> (más modernos, con esperas automáticas), <strong>Appium</strong> para móvil. Selenium sigue siendo el estándar por su soporte de lenguajes y navegadores y por el protocolo W3C.'),
  q('s9', 'Selenium', '¿Cómo navegas entre páginas?', '<code>driver.get(url)</code>, <code>driver.back()</code>, <code>driver.forward()</code>, <code>driver.refresh()</code>. Para leer: <code>driver.current_url</code> y <code>driver.title</code>.'),

  // Localizadores
  q('l1', 'Localizadores', '¿Qué estrategias de localización existen?', 'ID, NAME, CLASS_NAME, TAG_NAME, LINK_TEXT, PARTIAL_LINK_TEXT, CSS_SELECTOR y XPATH.'),
  q('l2', 'Localizadores', '¿Qué localizador prefieres y por qué?', 'ID o un atributo de test (<code>data-test</code>) por estabilidad. Después CSS, porque es rápido y legible. XPath cuando necesito buscar por texto o moverme al padre o a hermanos.'),
  q('l3', 'Localizadores', 'CSS vs XPath', 'CSS es más corto y legible, y suele ser algo más rápido. XPath es más potente: busca por texto, sube al padre y recorre ejes (following-sibling, ancestor). CSS no puede buscar por texto.'),
  q('l4', 'Localizadores', 'XPath absoluto vs relativo', 'El absoluto empieza en la raíz (<code>/html/body/...</code>) y se rompe con cualquier cambio. El relativo (<code>//</code>) busca en cualquier parte y es el que se debe usar.'),
  q('l5', 'Localizadores', '¿Cómo localizas un elemento con id dinámico (p. ej. user_8472)?', 'Con un atributo estable o con coincidencia parcial: CSS <code>[id^=\'user_\']</code> o XPath <code>//*[starts-with(@id,\'user_\')]</code> o <code>contains()</code>. Mejor aún, pedir a desarrollo un <code>data-testid</code>.'),
  q('l6', 'Localizadores', '¿Cómo buscas un elemento por su texto?', 'Con XPath: <code>//button[text()=\'Enviar\']</code> o <code>//a[contains(text(),\'Olvid\')]</code>. Para enlaces también sirven <code>By.LINK_TEXT</code> y <code>By.PARTIAL_LINK_TEXT</code>.'),
  q('l7', 'Localizadores', '¿Qué son los relative locators?', 'Una novedad de Selenium 4: localizan un elemento por su posición respecto a otro: <code>locate_with(By.TAG_NAME,"input").below(label)</code>. También <code>above</code>, <code>to_left_of</code>, <code>to_right_of</code> y <code>near</code>.'),
  q('l8', 'Localizadores', '¿Cómo compruebas que un elemento NO existe?', '<code>assert len(driver.find_elements(...)) == 0</code>. Si se trata de que desaparezca, uso <code>EC.invisibility_of_element_located</code>.'),

  // Esperas
  q('e1', 'Esperas', '¿Qué tipos de esperas hay?', '<strong>Implícita</strong> (global, para cada find_element), <strong>explícita</strong> (WebDriverWait con una condición concreta) y <strong>fluent</strong> (explícita con intervalo de sondeo y excepciones ignoradas configurables). Además está <code>time.sleep</code>, que no es recomendable.'),
  q('e2', 'Esperas', '¿Por qué no usar time.sleep()?', 'Porque espera un tiempo fijo: si sobra, el test es lento y, si falta, falla. Produce tests flaky. Una espera explícita espera solo lo necesario.'),
  q('e3', 'Esperas', 'Implícita vs explícita', 'La implícita se configura una vez y solo espera a que el elemento exista. La explícita espera una condición concreta (visible, clicable, texto...) de un elemento concreto. Prefiero las explícitas y no mezclarlas.'),
  q('e4', 'Esperas', '¿Por qué no mezclar esperas implícitas y explícitas?', 'Porque pueden combinarse de forma impredecible y alargar los tiempos de espera. La documentación oficial lo desaconseja.'),
  q('e5', 'Esperas', 'Nombra 5 expected_conditions', '<code>presence_of_element_located</code>, <code>visibility_of_element_located</code>, <code>element_to_be_clickable</code>, <code>text_to_be_present_in_element</code>, <code>invisibility_of_element_located</code>, <code>alert_is_present</code>, <code>url_contains</code>.'),
  q('e6', 'Esperas', '¿Cómo esperas a que desaparezca un spinner de carga?', '<code>WebDriverWait(driver, 15).until(EC.invisibility_of_element_located((By.CSS_SELECTOR, ".spinner")))</code>'),
  q('e7', 'Esperas', '¿Qué es una StaleElementReferenceException y cómo la evitas?', 'Ocurre cuando guardas un elemento y luego el DOM cambia (recarga o re-render), así que la referencia ya no vale. Se evita volviendo a localizar el elemento justo antes de usarlo, con una espera explícita o con métodos de Page Object que lo busquen cada vez.'),
  q('e8', 'Esperas', '¿Qué haces ante ElementClickInterceptedException?', 'Hay otro elemento encima (modal, banner de cookies, overlay). Espero a que desaparezca, lo cierro o hago scroll. El clic por JavaScript lo dejo como último recurso porque se salta lo que vería un usuario.'),

  // pytest
  q('p1', 'pytest', '¿Cómo descubre pytest los tests?', 'Busca archivos <code>test_*.py</code> o <code>*_test.py</code>, funciones <code>test_*</code> y clases <code>Test*</code> sin <code>__init__</code>.'),
  q('p2', 'pytest', '¿Qué es una fixture?', 'Una función con <code>@pytest.fixture</code> que prepara recursos (setup) y los limpia (teardown tras el <code>yield</code>). Los tests la reciben poniendo su nombre como parámetro.'),
  q('p3', 'pytest', '¿Qué scopes tiene una fixture?', '<code>function</code> (por defecto), <code>class</code>, <code>module</code>, <code>package</code> y <code>session</code>. Indican cada cuánto se crea de nuevo.'),
  q('p4', 'pytest', '¿Para qué sirve conftest.py?', 'Para definir fixtures y hooks compartidos por todos los tests de esa carpeta y sus subcarpetas, sin importarlos.'),
  q('p5', 'pytest', '¿Qué es parametrize?', '<code>@pytest.mark.parametrize</code> ejecuta el mismo test con distintos conjuntos de datos. Es la base del data-driven testing.'),
  q('p6', 'pytest', '¿Cómo ejecutas solo un grupo de tests?', 'Con marcadores <code>@pytest.mark.smoke</code> y <code>pytest -m smoke</code>, por nombre con <code>pytest -k login</code> o indicando el archivo o test: <code>pytest tests/test_login.py::test_ok</code>.'),
  q('p7', 'pytest', '¿Cómo ejecutas tests en paralelo?', 'Con el plugin <code>pytest-xdist</code>: <code>pytest -n 4</code>. Los tests deben ser independientes (cada uno con su navegador y sus datos).'),
  q('p8', 'pytest', '¿Cómo generas un informe?', '<code>pytest-html</code> (<code>pytest --html=report.html</code>), <code>--junitxml</code> para CI o Allure para informes más completos.'),
  q('p9', 'pytest', '¿Cómo harías una captura automática cuando falla un test?', 'Con el hook <code>pytest_runtest_makereport</code> en conftest.py: si el informe de la fase "call" ha fallado, obtengo el driver de <code>item.funcargs</code> y llamo a <code>save_screenshot</code>.'),
  q('p10', 'pytest', '¿Qué hacen skip y xfail?', '<code>skip</code> no ejecuta el test (con un motivo). <code>xfail</code> lo ejecuta, pero se espera que falle, por ejemplo por un bug conocido, y no rompe la suite.'),

  // POM
  q('m1', 'POM', '¿Qué es el Page Object Model?', 'Un patrón de diseño en el que cada página es una clase con sus localizadores y acciones. Los tests usan esos métodos en vez de localizadores directos.'),
  q('m2', 'POM', 'Ventajas de POM', 'Mantenibilidad (un cambio de UI se corrige en un solo sitio), reutilización, legibilidad y separación entre qué se prueba y cómo se interactúa.'),
  q('m3', 'POM', '¿Deben los Page Objects tener asserts?', 'En general no: la página interactúa y devuelve información, y el test verifica. Así un Page Object sirve para muchos tests distintos.'),
  q('m4', 'POM', '¿Qué pondrías en una BasePage?', 'El driver, un WebDriverWait y métodos comunes con espera incluida: <code>click</code>, <code>type</code>, <code>text_of</code>, <code>is_visible</code>, <code>open</code>.'),
  q('m5', 'POM', '¿Qué es BDD? ¿Lo has usado?', 'Behavior-Driven Development: los escenarios se escriben en lenguaje natural (Gherkin: <em>Given / When / Then</em>) y se conectan con código. En Python se hace con <code>behave</code> o <code>pytest-bdd</code>. Ayuda a que negocio, QA y desarrollo hablen el mismo idioma.'),
  q('m6', 'POM', '¿Cómo organizarías un framework de automatización desde cero?', 'Carpetas <code>pages/</code>, <code>tests/</code>, <code>data/</code> y <code>conftest.py</code> con la fixture del driver; configuración por entorno (URL, navegador) con variables o un archivo; esperas explícitas en BasePage; informes; ejecución en CI en modo headless.'),

  // Python
  q('y1', 'Python', '¿Qué hace yield en una fixture?', 'Entrega el valor al test y pausa la función. Cuando el test termina, la función continúa tras el <code>yield</code>, y ahí va el teardown.'),
  q('y2', 'Python', '¿Qué hace el * en find_elements(*LOCATOR)?', 'Desempaqueta la tupla <code>(By.ID, "x")</code> en dos argumentos separados.'),
  q('y3', 'Python', 'Lista vs tupla', 'La lista es mutable <code>[]</code> y la tupla inmutable <code>()</code>. Los localizadores suelen guardarse como tuplas porque no cambian.'),
  q('y4', 'Python', '¿Qué es self en una clase?', 'La referencia a la propia instancia. Se usa para acceder a sus atributos, como <code>self.driver</code>, y a sus métodos.'),
  q('y5', 'Python', '¿Cómo gestionas excepciones?', '<code>try / except TipoDeError / finally</code>. En tests prefiero que la excepción haga fallar el test y uso <code>finally</code> o fixtures para limpiar.'),
  q('y6', 'Python', '¿Qué es una list comprehension? Pon un ejemplo con Selenium', 'Una forma corta de crear listas: <code>[el.text for el in driver.find_elements(By.CLASS_NAME, "item")]</code>.'),

  // Avanzado
  q('a1', 'Avanzado', '¿Cómo manejas un alert de JavaScript?', '<code>alert = WebDriverWait(d,5).until(EC.alert_is_present())</code>, y después <code>alert.text</code>, <code>accept()</code>, <code>dismiss()</code> o <code>send_keys()</code>.'),
  q('a2', 'Avanzado', '¿Cómo trabajas con iframes?', 'Entro con <code>driver.switch_to.frame(...)</code> (por elemento, nombre o índice), o con <code>EC.frame_to_be_available_and_switch_to_it</code>, y salgo con <code>switch_to.default_content()</code>.'),
  q('a3', 'Avanzado', '¿Cómo cambias a una nueva pestaña?', 'Guardo <code>current_window_handle</code>, espero a que haya 2 ventanas, recorro <code>window_handles</code> y uso <code>switch_to.window(handle)</code> con la que no sea la original.'),
  q('a4', 'Avanzado', '¿Cómo haces hover o arrastrar y soltar?', 'Con <code>ActionChains(driver)</code>: <code>.move_to_element(el).perform()</code> o <code>.drag_and_drop(origen, destino).perform()</code>.'),
  q('a5', 'Avanzado', '¿Cuándo usarías execute_script?', 'Para hacer scroll (<code>scrollIntoView</code>), leer valores que no se ven o como último recurso para un clic. Con prudencia, porque se salta el comportamiento real del usuario.'),
  q('a6', 'Avanzado', '¿Qué es el modo headless y cuándo lo usas?', 'Navegador sin interfaz gráfica (<code>--headless=new</code>). Es más rápido y es lo habitual en CI. Para depurar, ejecuto con ventana.'),
  q('a7', 'Avanzado', '¿Qué es Selenium Grid?', 'Un hub que reparte los tests entre nodos con distintos navegadores o sistemas para ejecutarlos en paralelo. Se usa con <code>webdriver.Remote</code>. Hay versiones en la nube como BrowserStack o Sauce Labs.'),
  q('a8', 'Avanzado', '¿Cómo integrarías los tests en CI/CD?', 'Un pipeline (GitHub Actions, Jenkins, GitLab CI, Azure DevOps) que instala dependencias y ejecuta <code>pytest</code> en headless en cada push o PR. Publica el informe y las capturas de los fallos y bloquea el merge si falla la suite smoke.'),
  q('a9', 'Avanzado', '¿Cómo subes un archivo con Selenium?', 'Con <code>send_keys</code> de la ruta absoluta en el <code>&lt;input type="file"&gt;</code>, sin abrir el diálogo del sistema.'),
  q('a10', 'Avanzado', '¿Se pueden automatizar CAPTCHAs o 2FA?', 'No se deberían automatizar: están para impedirlo. En entornos de prueba se desactivan o se usan claves de test o bypass acordados con desarrollo.'),

  // QA
  q('q1', 'QA', '¿Qué es la pirámide de testing?', 'Muchos tests unitarios en la base, menos de integración o API en medio y pocos de UI/E2E arriba, porque estos son más lentos, caros y frágiles.'),
  q('q2', 'QA', 'Smoke vs sanity vs regresión', '<strong>Smoke</strong>: comprobar que lo crítico funciona antes de seguir probando. <strong>Sanity</strong>: comprobación rápida y concreta tras un cambio o arreglo. <strong>Regresión</strong>: verificar que lo que ya funcionaba sigue funcionando.'),
  q('q3', 'QA', '¿Qué automatizarías y qué no?', 'Sí: regresión, smoke, flujos críticos y repetitivos, y pruebas con muchos datos. No: funcionalidades que cambian constantemente, pruebas exploratorias o de usabilidad y casos que se ejecutan una sola vez.'),
  q('q4', 'QA', '¿Qué es un test flaky y cómo lo arreglas?', 'Un test que a veces pasa y a veces falla sin cambios en el código. Reviso las esperas (quito sleeps), la independencia entre tests, los datos compartidos y el entorno, y los localizadores frágiles. No lo tapo con reintentos sin investigar.'),
  q('q5', 'QA', '¿Qué incluye un buen bug report?', 'Un título claro, el entorno, los pasos para reproducirlo, el resultado esperado frente al obtenido, evidencias (captura, vídeo, logs), severidad y prioridad.'),
  q('q6', 'QA', 'Severidad vs prioridad', 'La severidad es el impacto técnico en el sistema. La prioridad es la urgencia con la que hay que arreglarlo según el negocio. Un error tipográfico en el logo puede tener severidad baja y prioridad alta.'),
  q('q7', 'QA', '¿Qué son las particiones de equivalencia y los valores límite?', 'Agrupar entradas que el sistema trata igual y probar un valor de cada grupo, y probar en los bordes. Si se acepta una edad de 18 a 65: 17, 18, 65 y 66.'),
  q('q8', 'QA', 'Verificación vs validación', 'Verificación: ¿lo estamos construyendo bien, según la especificación? Validación: ¿estamos construyendo lo correcto, lo que necesita el usuario?'),
  q('q9', 'QA', '¿Qué partes tiene un caso de prueba?', 'ID, título, precondiciones, pasos, datos de prueba, resultado esperado y, al ejecutarlo, resultado obtenido y estado.'),
  q('q10', 'QA', '¿Cómo encaja QA en un equipo ágil/Scrum?', 'Participa desde el refinamiento (criterios de aceptación), prueba dentro del sprint, automatiza la regresión y colabora con desarrollo: el shift-left, probar lo antes posible.'),
  q('q11', 'QA', 'Caja negra vs caja blanca', 'Caja negra: pruebo funcionalidad sin ver el código (lo habitual en QA y Selenium). Caja blanca: pruebo conociendo el código interno, como en los tests unitarios.'),
  q('q12', 'QA', '¿Qué harías si encuentras un bug justo antes de una release?', 'Lo reproduzco y documento bien, evalúo su severidad e impacto y lo comunico enseguida al equipo y al PO con datos para que se decida si bloquea la release o no. No me lo guardo ni lo decido yo solo.'),
];
