import{test,expect} from '@playwright/test';
import { loginpage } from '../../pagesObjects/loginPage';
import data  from '../../logindata.json'

test('Valid Login Test', async ({page}) => 
    {
        //const email = 'sd@gmail.com';
        //const password = 'Abcdefgh@11';
        const LoginPage = new loginpage(page);
        await LoginPage.openeventhub();
        await LoginPage.logintoeventhub(data.validUser.email, data.validUser.password);
        await expect(LoginPage.header).toHaveText(/Discover & Book\s*Amazing Events/);
        await expect(LoginPage.emailvalidation).toHaveText(data.validUser.email);
        await expect(LoginPage.logoutbutton).toBeVisible();

    });
