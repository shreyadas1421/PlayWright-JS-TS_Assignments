import {loginpage} from '../pagesObjects/loginPage';
import {eventpage} from '../pagesObjects/eventPage';
import {bookingdetailpage} from '../pagesObjects/bookingdetailPage';
import {maybookingpage} from '../pagesObjects/mybookingPage';
import {eventdetailpage} from '../pagesObjects/eventdetailPgae';

class POmanager
{
    constructor(page)
    {
        this.page= page;
        this.loginpage = new loginpage(page);
        this.eventpage = new eventpage(page);
        this.bookingdetailpage = new bookingdetailpage();
        this.maybookingpage = new maybookingpage();
        this.eventdetailpage = new eventdetailpage();

    }

    getLoginPage()
    {
        return this.loginpage;
    
    }

    geteventPage()
    {
        return this.eventpage;
    
    }

    bookingdetailpage()
    {
        return this.bookingdetailpage;
    
    }
     maybookingpage()
    {
        return this.maybookingpage;
    
    }
     eventdetailpage()
    {
        return this.eventdetailpage;
    
    }
}
module.exports = { POmanager };