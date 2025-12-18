import {test, expect} from '@playwright/test'

test('Count no of links', async({page})=>{
 await page.goto('https://google.com')
//Approach -1
 const links1 = page.locator('a')
 console.log('No of Links=', links1.count())
 await expect(links1).toHaveCount(25)

 //Approach -2
 const links2 = await page.locator('a').all()
 console.log('No of Links='+links2.length)
 expect(links2).toHaveLength(25)

 //Approach-3
 const links3 = await page.$$('a')
 console.log('No of Links='+links3.length)
 expect(links3).toHaveLength(links3.length)
})

test('Display first 3 links', async({page})=>{
 await page.goto('https://google.com')
 let firstLink = await page.locator('a').first().textContent()
 console.log("First Link name=",firstLink)

 let secondLink = await page.locator('a').nth(1).textContent()
 console.log("Second Link name=",secondLink)

 let thirdLink = await page.locator('a').nth(2).textContent()
 console.log("Third Link name=",thirdLink)

 let lasttLink = await page.locator('a').last().textContent()
 console.log("Last Link name=",lasttLink)
})

test('Displaying all Links', async({page})=>{
    await page.goto('https://google.com')

    const links = await page.locator('a').all()

    console.log("=========Link Names=================")
    for(let link of links)
    {
        const linkName = await link.textContent()
        console.log(linkName)
    }
})

test('Displaying Footer links', async({page})=>{
    await page.goto('https://google.com')
   
    //Identifying footer
    const footer = page.locator('.c93Gbe')

    //Identifying links under footer
    const footerLinks = await footer.locator('a').all()
    console.log('No of footer links =', footerLinks.length)

    console.log("========Footer Links===============")
    for(let footerLink of footerLinks)
    {
        const linkName = await footerLink.textContent()
        console.log(linkName)
    }

})

test('Language links', async({page})=>{
    await page.goto('https://google.com')
   
    //Identifying Language Sections
    const languageSection = page.locator('#SIvCob')

    //Identifying links under Language section
    const languageLinks = await languageSection.locator('a').all()
    console.log('No of Language links =', languageLinks.length)

    console.log("========Language Links===============")
    for(let languageLink of languageLinks)
    {
        const languageName = await languageLink.textContent()
        console.log(languageName)
    }
})

 test('displaying links excpet language links', async({page})=>{
    await page.goto('http://google.com')

    const specificLinks = await page.locator(':not(#SIvCoba>a) a').all()
    console.log('No of specific Links:', specificLinks.length)
  
    console.log('=================other Links=================')
    for(let specificLink of specificLinks)
    {
       const specificLinkName = await specificLink.textContent()
       console.log(specificLinkName)
    }
 })