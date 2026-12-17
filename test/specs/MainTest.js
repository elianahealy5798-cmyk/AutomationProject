import { browser,expect } from '@wdio/globals'
import path from 'path';
import LoginPage from '../pageobjects/login.js'
import MyCases from '../pageobjects/myCases.js'
import CaseDocuments from '../pageobjects/documents.js'
import BoardView from '../pageobjects/board.js'
import MyLogin from '../pageobjects/mylogin.js'

describe('Login Page', () => {
    it('Logs in', async () => {
        await LoginPage.go();
        await LoginPage.login(MyLogin.username, MyLogin.password);//Replace inside () with `yourusername, yourpassword`
        await LoginPage.logoutLink.waitForDisplayed({ timeout: 3000 }).catch(() => browser.refresh());
    })})
   
describe('MyCases test', () => {
    it('create case', async () => {
        await MyCases.create()
        await expect(browser).toHaveUrl('https://app.thecasework.com/case/new')
        await MyCases.back()
    })
    it('brought to cases', async () => {
        await MyCases.clickCases(async (name, expectedName) => {
            await expect(name).toHaveText(expectedName);
    })
    it('scroll to last case', async () => {
        await MyCases.scroll()
        await expect(MyCases.lastRow).toBeDisplayedInViewport();
    })

    it('search filter', async () => {
        await MyCases.filter()
        await expect(MyCases.textBox).toHaveValue('')
    })
    })})

describe('Board test', () => {
    it('should open board view', async () => {
        await BoardView.goToBoard()
    })
    it('check each status', async () => {
        await BoardView.statusCheck(async (name, statusName) => {
            await expect(name).toContain(statusName);
    })})
    it('drag to last column and check', async () => {
        await BoardView.dragLastCheck(async (status, laststatusName) => {
            await expect(status).toHaveText(laststatusName, { containing: true });
    })
    })

})
 
describe('Documents test', () => {
    it('bring to documents', async () => {
        await CaseDocuments.documentGo()
    })  
    it('upload', async () => {
        await CaseDocuments.upload()
        await expect(CaseDocuments.fileName).toHaveText(fileName, { containing: true });
    })
    
    it('other options', async () => {
        await CaseDocuments.buttonActions()
        await LoginPage.logout()
    })
})




    
    