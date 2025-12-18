Required softwares for Playwright
=================================
1.NodeJs
2.Visual Studio cod
Steps to configure Playwright
==============================
1.Create a workspace in the system(Eg:PlaywrightOct11)
2.Open Visual studio code=>point to the workspace(File->open folder->point to PlaywrightOct11)
3.Terminal->New Terminal:npm init playwright@latest 

NPM:Node pakackage manager
============================
=> it is part of nodejs
=> using this npm, we will configure different packages,will customize different commands

How wouild you configure existing project
============================================
1.first, you will clone the project from Github/Bitbucket/GitLab
 git clone <url>
2.npm i or npm install or npm install --force

node_modules:it is providing runtime environment for Nodejs project
tests:default folder which is pointing to implement Testscript file
Eg: <fileName>.spec.ts
or
login.spec.ts
playwright.config.ts:it is Terunner file of the playwright, based on information scripts will execute
package.json:it is heart of the Nodejs project, without this file, nodejs will not recagnize

===13-10-2025====
Execute spec files
===================
npx playwright test => execute all specfiles in headless mode

npx playwright show-report => displaying html report

npx playwright test --project=chromium : execute testscripts in chrome browser in headless mode

npx playwright test --project=chromium --headed: execute testscripts in chrome browser with headed option

npx playwright test <specfile> --project=chromium --headed : execute testscripts in speciffile in chrome browser with headed option

npx playwright test <specfile> --project=chromium --headed --debug:it executes scripts in debug mode

customize command
==================
=>package.json
=>scripts : it is a object
=>provide info in the form Key & Value 
eg: "specfile":"npx playwright test --project=chromium --headed"
=>Save it
=>npm run <key>(Eg:specfile)

test('Verify Title',function(){
    
})

Callback function: A function which you are sending as a paramter to another function
Highorder function: A function which is accepting a Paramter

function <functionName()
{
	
}

===14-10-2025======

Q: What is fixture
=>A fixture is something that gives you a ready-to-use setup for your test.
=>page is automatically created by Playwright before the test starts.
=>You don’t need to write code to launch the browser or open a tab.
=>It’s automatically closed after the test finishes.

Advantages of fixture {page}
==============================
No manual setup – Playwright opens and closes the page automatically.
Isolation – Each test gets a fresh page (so no data leak between tests).
Less code – You don’t have to launch or close browsers yourself.
Speed & parallel run – Multiple pages can run in parallel safely.
Reusable setup – You can also create your own custom fixtures (like login setup).

What is Asynchrnous programming
================================
Asynchronous programming means executing tasks without waiting for previous tasks to finish.

It helps run multiple operations together — very useful for tasks like API calls, waits, or browser actions in Playwright.

different techniques for Asynchrnous programming
===================================================
1.callback
2.promise
3.Async-Await
4.Promise.all, promise.race,Promise.allSettled

Q: What are all different ways to create/declare a variable
1.var
2.let
3.const

Q:Types of Assertions
========================
1.Hard Assertion : Whereever you see failure, it stops execution
2.Soft Assertion

Interacting With WebElements
=============================
To interact with webelements, we will use different types of locators

Locators
========
1.Css Selector
2.Xpath
3.Property

Built-in Locators
==================
page.getByRole() to locate by explicit and implicit accessibility attributes.
page.getByText() to locate by text content.
page.getByLabel() to locate a form control by associated label's text.
page.getByPlaceholder() to locate an input by placeholder.
page.getByAltText() to locate an element, usually image, by its text alternative.
page.getByTitle() to locate an element by its title attribute.
page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured).

==16-10-2025====

<textarea jsname="yZiJbe" class="gLFyf" aria-controls="Alh6id" aria-owns="Alh6id" autofocus="" title="Search" value="" aria-label="Search" placeholder="" aria-autocomplete="both" aria-expanded="false" aria-haspopup="false" autocapitalize="off" autocomplete="off" autocorrect="off" id="APjFqb" maxlength="2048" name="q" role="combobox" rows="1" spellcheck="false" data-ved="0ahUKEwiD_sjp0KeQAxU13jgGHUrCF2UQ39UDCAU"></textarea>

tagNagme => textArea

Css Selector:
============
#APjFqb

xpath
======
=>it is providing address of an element

Types of xpaths
===============
1.Relative xpath
2.partial xpath
3.complete xpath or full xpath or absolute xpath

Eg:
===
/html/body/div[2]/div[4]/form/div[1]/div[1]/div[1]/div[1]/div[2]/textarea => full xpath
//*[@id="APjFqb"] => Relative xpath

Q:What is the difference between / & //

How to write your own xpath
=============================
//<tagName>[@attribute='value']

How to write your own css
=============================
<tagName>[attribute='value']

//textarea[@id="APjFqb"]
//textarea[@name='q']

How to verify Css Or xpath 
=============================
xpath:
a) F12 -> Console -> Clear console
b) $x("<your xpath>") -> Enter 

css:
a) F12 -> Console -> Clear console
b) $$("<your css>") -> Enter

textarea[class='gLFyf']
.gLFyf

#APjFqb

for-of loop
=============
for(variable of array/list)
{
    
}
===================================================
21-10-2025

<td class="table5"><!-- perl mysql php web host -->


<br><input type="checkbox" name="option1" value="Milk"> Milk<br><input type="checkbox" name="option2" value="Butter" checked=""> Butter<br><input type="checkbox" name="option3" value="Cheese"> Cheese<br><div align="center"></div><br>
</td>

Css:

body > div:nth-child(2) > table:nth-child(14) > tbody > tr > td.main > table > tbody > tr > td > div > span > form > table:nth-child(37) > tbody > tr > td > table > tbody > tr > td

form > table:nth-child(37) > tbody > tr > td > table > tbody > tr > td [correct]

form > table:nth-child(37) table > tbody > tr > td [correct]

form > table:nth-child(37) tr > td

xpath:
/html/body/div[2]/table[9]/tbody/tr/td[4]/table/tbody/tr/td/div/span/form/table[3]/tbody/tr/td/table/tbody/tr/td

Customixation xpath & Css
=========================
td[class='table5']

or

.table5:nth-child(1)

//td[@class='table5']

(//td[@class='table5'])[2]
(//td[@class='table5'])[position()=2]

<input type="checkbox" name="option1" value="Milk">

<input type="checkbox" name="option2" value="Butter" checked="">

<input type="checkbox" name="option3" value="Cheese">
========================= ===========================================================================
21-10-2025
Handling Radio Button

What is == and === in javascript?
 ===: It is strictly typed, it compares the value and type also
== : It compare only content, internal coherence type casting is happened.
