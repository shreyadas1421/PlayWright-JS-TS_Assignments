import{test,expect} from '@playwright/test';
import { loginpage } from '../../pagesObjects/loginPage';
import data  from '../../utils/logindata.json'

test('inValid Login Test', async ({page}) => 
    {
        const LoginPage = new loginpage(page);
        await LoginPage.openeventhub();
        await LoginPage.logintoeventhub(data.invalidUsers[0].email, data.invalidUsers[0].password);
        await expect(LoginPage.erroremailmsg).toHaveText("Enter a valid email");
        await LoginPage.logindataclear();
        await LoginPage.logintoeventhub(data.invalidUsers[1].email, data.invalidUsers[1].password);
        await expect(LoginPage.errorpasswordmsg).toBeVisible();
        await LoginPage.logindataclear();
        await LoginPage.logintoeventhub(data.invalidUsers[2].email, data.invalidUsers[2].password);
        await expect(LoginPage.errorpopup).toBeVisible();
       

        await expect(page).toHaveURL(/login/);
        
    });

test('dirrefent url Test', async ({page}) => 
{
        const LoginPage = new loginpage(page);
        await LoginPage.openeventhubwithdifferenturl();
        await expect(page).toHaveURL(/login/);
});