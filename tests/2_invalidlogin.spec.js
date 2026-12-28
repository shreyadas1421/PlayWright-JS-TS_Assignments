import{test,expect} from '@playwright/test';
import { loginpage } from '../pagesObjects/loginPage';
import data  from '../logindata.json'

test('inValid Login Test', async ({page}) => 
    {
        const LoginPage = new loginpage(page);
        await LoginPage.openeventhub();
        await LoginPage.logintoeventhub(data.invalidUsers.email, data.invalidUsers.password);
        await expect(page).toHaveURL(/login/);
        
    });