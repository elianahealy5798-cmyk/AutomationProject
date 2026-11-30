import { browser,expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'
import MyCases from '../pageobjects/myCases.page.js'
import CaseDocuments from '../pageobjects/documents.page.js'
import BoardView from '../pageobjects/board.page.js'
import MyLogin from '../pageobjects/mylogin.page.js'

describe('login', () => {
    it('should function', async () => {
        await LoginPage.open();
        await LoginPage.login(username.MyLogin, password.MyLogin);
    })})
describe('MyCases test', () => {
    it('should function', async () => {
        await MyCases.createCase.click()
        await expect(browser).toHaveUrl('https://app.thecasework.com/case/new')
        await browser.back();
    })})

describe('Board test', () => {
    it('should function', async () => {
        await 
        await expect()

//         it('should demonstrate the dragAndDrop command', async () => {
//     const elem = $('#someElem')
//     const target = $('#someTarget')

//     // drag and drop to other element
//     await elem.dragAndDrop(target)

//     // drag and drop relative from current position
//     await elem.dragAndDrop({ x: 100, y: 200 })
// })
    })})

describe('Documents test', () => {
    it('should function', async () => {
        await 
        await expect()

        // await $('#file-upload').setFiles('/path/to/file.png')
        // await $('#file-upload').setFiles(['/path/to/a.png', '/path/to/b.png'])
    })})



            await LoginPage.logout();

    
    //await expect(RecentCases.openRecent).toExist()
//             await RecentCases.openRecent.click()
//             await expect(RecentCases.openedCases).toExist()
//             for (let position = 1; position <= 5; position++) {
//                 const row = await RecentCases.getMainGridRowByPosition(position);
//                 await row.doubleClick(); 
//                 await browser.back();
// }