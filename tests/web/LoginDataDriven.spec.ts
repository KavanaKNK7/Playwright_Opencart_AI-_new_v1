import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { MyAccountPage } from '../../pages/MyAccountPage';
import { DataProvider } from '../../utils/dataProvider';
import { TestConfig } from '../../test.config';
import { HomePage } from '../../pages/HomePage';
import path from 'path';


//Load JSON test data

const jsonPath=path.resolve(__dirname, '../../testdata/opencart_logindata.json');
const jsonTestData=DataProvider.getTestDataFromJson(jsonPath);


for(const [index, data] of jsonTestData.entries())
{
   test(`Login Test with JSON Data: ${data.testName} ${index + 1} @datadriven`, async({page})=>{

        const config = new TestConfig(); // create instance
        await page.goto(config.appUrl);    // getting appURL from test.config.ts file

        const homePage = new HomePage(page);
        await homePage.clickMyAccount();
        await homePage.clickLogin();

        const loginPage = new LoginPage(page);
        await loginPage.login(data.email, data.password);

        if(data.expected.toLowerCase()==='success')
        {
            const myAccountPage=new MyAccountPage(page);
            const isLoggedIn=await myAccountPage.isMyAccountPageExists();
            expect(isLoggedIn).toBeTruthy();

        }
        else{
            const errorMessage=await loginPage.getloginErrorMessage();
            //expect(errorMessage).toBe('Warning: No match for E-Mail Address and/or Password.');
            expect(errorMessage).toContain('Warning: No match');
        }
    })

}



//Load CSV test data

const csvPath = path.resolve(__dirname, '../../testdata/opencart_logindata.csv');
const csvTestData = DataProvider.getTestDataFromCsv(csvPath);


for(const [index, data] of csvTestData.entries())
{
   test(`Login Test with CSV Data: ${data.testName} ${index + 1} @datadriven`, async({page})=>{

        const config = new TestConfig(); // create instance
        await page.goto(config.appUrl);    // getting appURL from test.config.ts file

        const homePage = new HomePage(page);
        await homePage.clickMyAccount();
        await homePage.clickLogin();

        const loginPage = new LoginPage(page);
        await loginPage.login(data.email, data.password);

        if(data.expected.toLowerCase()==='success')
        {
            const myAccountPage=new MyAccountPage(page);
            const isLoggedIn=await myAccountPage.isMyAccountPageExists();
            expect(isLoggedIn).toBeTruthy();

        }
        else{
            const errorMessage=await loginPage.getloginErrorMessage();
            //expect(errorMessage).toBe('Warning: No match for E-Mail Address and/or Password.');
            expect(errorMessage).toContain('Warning: No match');    
        }
    })

}