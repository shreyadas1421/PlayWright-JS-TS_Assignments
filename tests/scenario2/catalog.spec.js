import{test,expect} from '@playwright/test';
import { eventpage } from '../../pagesObjects/eventPage';
import { loginpage } from '../../pagesObjects/loginPage';
import data  from '../../utils/logindata.json';
import data1  from '../../utils/eventpagedata.json';


test('Reset Filter', async({page})=>
{
    const LoginPage = new loginpage(page);
    const EvenetPage= new eventpage(page);
    await LoginPage.openeventhub();
    await LoginPage.logintoeventhub(data.validUser.email, data.validUser.password);
    await EvenetPage.searchEvent(data1.search.searchText,data1.search.Filtercatagory,data1.search.city,data1.search.expectedTittle);
    await EvenetPage.resetFilter.click();
    expect(await EvenetPage.eventCards.count()).toBeGreaterThanOrEqual(3);

    for(let i=0; i<=EvenetPage.eventCards.count(); i++)
    {
        const card= EvenetPage.eventCards.nth(i);

        await expect(card.getByRole('heading')).toHaveText(/\S/);
        await expect(crad.EvenetPage.booknow).toBeVisible();


    }
    

});