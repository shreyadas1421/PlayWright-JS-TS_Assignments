import{test,expect} from '@playwright/test';
import { eventpage } from '../../pagesObjects/eventPage';
import { loginpage } from '../../pagesObjects/loginPage';
import data  from '../../utils/logindata.json';
import data1  from '../../utils/eventpagedata.json';



test('search event', async({page})=>
{   
    const LoginPage = new loginpage(page);
    const EvenetPage= new eventpage(page);
    await LoginPage.openeventhub();
    await LoginPage.logintoeventhub(data.validUser.email, data.validUser.password);
    await EvenetPage.searchwithText(data1.search.searchText);
    await EvenetPage.searchwithCategory(data1.search.Filtercatagory);
    await EvenetPage.searchwithCity(data1.search.city);

    //point 3: sign in, search World, choose Conference and Hyderabad from the data file, and assert exactly one card remains and it is World Tech Summit, with a price and seats shown
    const {card,price} = await EvenetPage.searchEvent(data1.search.searchText,data1.search.Filtercatagory,data1.search.city,data1.search.expectedTittle);
    //point 2: a method that returns the card whose title matches a given tex
    await  expect(card).toContainText(data1.search.expectedTittle);
    await  expect(card).toHaveCount(data1.search.expectedfilteredcardcount);

    //pont 4: Open Book Now from inside that card and assert the URL contains /events/, the heading equals the card title, and the price per ticket matches the card.
    const {cardTitle,price1,currenturl}= await EvenetPage.booknow(card)
    await  expect(cardTitle).toHaveText(data1.search.expectedTittle);
    expect(currenturl).toContain('/events/');
    await expect(price1).toHaveText(price);


    



})