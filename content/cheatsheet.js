// Chuleta de una pantalla.
export const CHEAT = [
  {
    title: 'Imports de siempre',
    py: `from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.support.ui import WebDriverWait, Select
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.common.action_chains import ActionChains
`,
  },
  {
    title: 'Abrir, buscar, interactuar',
    py: `driver = webdriver.Chrome()
driver.get("https://...")
el = driver.find_element(By.ID, "x")
els = driver.find_elements(By.CSS_SELECTOR, ".item")   # lista
el.click(); el.clear(); el.send_keys("texto", Keys.ENTER)
el.text; el.get_attribute("value"); el.is_displayed()
driver.title; driver.current_url
driver.quit()
`,
  },
  {
    title: 'Esperas explícitas',
    py: `wait = WebDriverWait(driver, 10)
wait.until(EC.visibility_of_element_located((By.ID, "x")))
wait.until(EC.element_to_be_clickable((By.ID, "x"))).click()
wait.until(EC.text_to_be_present_in_element((By.ID, "x"), "OK"))
wait.until(EC.invisibility_of_element_located((By.CSS_SELECTOR, ".spinner")))
wait.until(EC.url_contains("/home"))
`,
  },
  {
    title: 'Select, alerts, frames, ventanas',
    py: `Select(driver.find_element(By.ID, "s")).select_by_visible_text("Op 2")
alert = wait.until(EC.alert_is_present()); alert.accept()
driver.switch_to.frame("frame_id"); driver.switch_to.default_content()
driver.switch_to.window(driver.window_handles[-1])
ActionChains(driver).move_to_element(el).perform()
driver.execute_script("arguments[0].scrollIntoView();", el)
driver.save_screenshot("captura.png")
`,
  },
  {
    title: 'pytest',
    py: `# pytest -v | -k nombre | -m smoke | -x | -s | -n 4 (xdist)
import pytest

@pytest.fixture
def driver():
    d = webdriver.Chrome()
    yield d
    d.quit()

@pytest.mark.parametrize("user, ok", [("standard_user", True), ("locked_out_user", False)])
def test_login(driver, user, ok):
    ...
`,
  },
];

export const CHEAT_HTML = `
<h3>Localizadores rápidos</h3>
<table>
<tr><th>Quiero…</th><th>CSS</th><th>XPath</th></tr>
<tr><td>por id</td><td><code>#login</code></td><td><code>//*[@id='login']</code></td></tr>
<tr><td>por clase</td><td><code>.btn</code></td><td><code>//*[contains(@class,'btn')]</code></td></tr>
<tr><td>por atributo</td><td><code>[data-test='user']</code></td><td><code>//*[@data-test='user']</code></td></tr>
<tr><td>por texto</td><td>✗</td><td><code>//button[text()='OK']</code></td></tr>
<tr><td>hijo directo</td><td><code>ul &gt; li</code></td><td><code>//ul/li</code></td></tr>
<tr><td>padre</td><td>✗</td><td><code>//span/..</code></td></tr>
<tr><td>n-ésimo</td><td><code>li:nth-child(2)</code></td><td><code>(//li)[2]</code></td></tr>
</table>
<h3>Frases clave para la entrevista</h3>
<ul>
<li>"Esperas explícitas, nunca <code>sleep</code>; no mezclo implícitas y explícitas."</li>
<li>"Localizadores: ID o <code>data-test</code> &gt; CSS &gt; XPath relativo."</li>
<li>"POM para mantenibilidad; asserts en los tests, no en las páginas."</li>
<li>"Tests independientes: navegador nuevo por test con una fixture."</li>
<li>"Pirámide: pocos tests de UI, centrados en flujos críticos."</li>
</ul>
`;
