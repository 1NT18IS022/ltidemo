import { test, expect , Browser, BrowserContext, Page  } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import {GithubPage} from '../pages/githubPage';

let context:BrowserContext;
let page:Page;

let gitHubPage:GithubPage;

test.beforeAll(async ({browser}:{browser:Browser})=>{
   context=await browser.newContext();
   page=await context.newPage();
   gitHubPage=new GithubPage(page);
    const loginPage=new LoginPage(page);
    await page.goto(process.env.BASE_URL!);
  //  await loginPage.login(
  //   process.env.USERNAME_GIT!,
  //   process.env.PASSWORD!,
  //   process.env.BASE_URL!
  //  )

   
  
});


test.describe('Github Testing',()=>{

    
    test('Github title validation',async ()=>{
        await expect(page).toHaveTitle("GitHub");
    })

    test('Playwright repo Search validaton',async()=>{
     await gitHubPage.repoSearchValidation();
    })

    test('Repository validation',async ()=>{
        
        await gitHubPage.repoSearchValidation();
        await gitHubPage.repositoryValidation();
    })

    test('New Repo Creation Validation',async ()=>{
        
        await gitHubPage.newRepoCreation();
    })

    test('Issues Page validation',async()=>{
        await gitHubPage.repoSearchValidation();
        await gitHubPage.issuesPageValidation();
    })

    test('Pull requestes page validation',async()=>{
         await gitHubPage.repoSearchValidation();
        await gitHubPage.pullRequestPageValidation();
    })

     test('Action page validation',async()=>{
         await gitHubPage.repoSearchValidation();
        await gitHubPage.actionsPageValidation();
    })

    test('Project page validation',async()=>{
         await gitHubPage.repoSearchValidation();
        await gitHubPage.projectPageValidation();
    })

    test('Language tab validation',async()=>{
        await gitHubPage.repoSearchValidation();
        await gitHubPage.languageTabValidation();
        })

    test('SignOut validation',async()=>{
       await gitHubPage.signOutValidation();
    })


    test('getting locators',async()=>{

    const results = await page.evaluate(() => {
    const seen = new Set();
    function short(s:any, n = 120) { return s ? s.replace(/\s+/g, ' ').trim().slice(0, n) : ''; }

    const nodes = Array.from(document.querySelectorAll('body *'));
    const out = [];

    for (const el of nodes) {
      if (!(el instanceof Element)) continue;
      const tag = el.tagName.toLowerCase();
      if (['script', 'style', 'meta', 'link', 'svg', 'path', 'noscript'].includes(tag)) continue;

      const id = el.id || null;
      const name = el.getAttribute('name') || null;
      const ariaLabel = el.getAttribute('aria-label') || null;
      const ariaLabelledBy = el.getAttribute('aria-labelledby') || null;
      const placeholder = el.getAttribute('placeholder') || null;
      const role = el.getAttribute('role') || null;
      const text = short(el.textContent);

      
      let selector = null;
      try {
        if (id) selector = `#${CSS.escape(id)}`;
        else if (name) selector = `${tag}[name="${name.replace(/"/g, '\\"')}"]`;
        else if (ariaLabel) selector = `${tag}[aria-label="${ariaLabel.replace(/"/g, '\\"')}"]`;
        else if (placeholder) selector = `${tag}[placeholder="${placeholder.replace(/"/g, '\\"')}"]`;
        else if (text && text.length < 80) selector = `${tag}:has-text("${text.replace(/"/g,'\\"')}")`;
        else {
          const cls = (el.className && typeof el.className === 'string') ? el.className.split(/\s+/).filter(Boolean)[0] : null;
          selector = cls ? `${tag}.${CSS.escape(cls)}` : tag;
        }
      } catch (e) {
        selector = tag;
      }

      if (!selector || seen.has(selector)) continue;
      seen.add(selector);

      out.push({
        tag,
        selector,
        role,
        id,
        name,
        ariaLabel,
        ariaLabelledBy,
        placeholder,
        text,
      });
    }

   
    return out.slice(0, 1000); 
  });

  const signIn= results.find((el:any)=>el.text==='Sign in' || el.ariaLabel==='Sign in' || el.role==='button' && el.selector.includes('sign-in'));
  console.log(results[0]);
    })


    

})

