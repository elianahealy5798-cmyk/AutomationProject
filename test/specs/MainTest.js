import { browser,expect } from '@wdio/globals'
import path from 'path';
import LoginPage from '../pageobjects/login.js'
import MyCases from '../pageobjects/myCases.js'
import CaseDocuments from '../pageobjects/documents.js'
import BoardView from '../pageobjects/board.js'
import MyLogin from '../pageobjects/mylogin.js'

describe('Login Page', () => {
    it('Logs in', async () => {
        await browser.deleteAllCookies()
        await LoginPage.open();
        await browser.maximizeWindow()
        await LoginPage.login(MyLogin.username, MyLogin.password);//Replace inside () with `yourusername, yourpassword`
        await LoginPage.logoutLink.waitForDisplayed({ timeout: 3000 }).catch(() => browser.refresh());
    })})
    
describe('MyCases test', () => {
    it('create case', async () => {
        await MyCases.createCase.click()
        await expect(browser).toHaveUrl('https://app.thecasework.com/case/new')
        await browser.back();
    })
    it('brought to cases', async () => {
        const rowCount = await MyCases.allGridRows.length
        for (let position = 1; position <= rowCount; position++) {
            const row = await MyCases.getRowPositions(position)
            await MyCases.getRowPositions(position);
            await row.doubleClick();

            await browser.back();
    }})
    it('scroll to last case', async () => {
        const row = await MyCases.allGridRows
        const lastRow = row[row.length - 1]
        await lastRow.scrollIntoView();
        await expect(lastRow).toBeDisplayedInViewport();
    })

    it('search filter', async () => {
        for (const filters of MyCases.filters) {
            await MyCases.xButton.click()
            await expect(MyCases.textBox).toHaveValue('')
            await MyCases.textBox.setValue(filters)

            const names = await $$(MyCases.allGridRows).map(el => el.getText())
            return names.length > 0 && names.every(n => n.toLowerCase().includes(filters))
        }

    })
    })

describe('Board test', () => {
    it('should open board view', async () => {
        await BoardView.goToBoard()
    })
    it('check each status', async () => {
        const columns = await BoardView.columns
        for (const eachColumn of columns) {
            const name = await eachColumn.getAttribute('aria-label');
            const links = await BoardView.getCaseLinks(eachColumn);
            const statusName = name.replace(' cases', '');

            for (const link of links) {
                await link.click();
                await expect(BoardView.status).toHaveText(statusName, { containing: true });
                await browser.back();
                await BoardView.board.click()
    }}
    })
    it('drag to last column and check', async () => {
        const card = await BoardView.caseCards.getElements()
        const column = await BoardView.columns.getElements()
        await card[0].dragAndDrop(column[column.length - 1])
        await BoardView.toastPopup.waitForDisplayed({ timeout: 15000 }).catch(() => browser.refresh());
        await BoardView.board.click()
        await BoardView.toastPopup.waitForDisplayed({ timeout: 5000 })
        const name = await column[column.length - 1].getAttribute('aria-label');
        const links = await BoardView.getCaseLinks(column[column.length - 1]).getElements();
        const statusName = name.replace(' cases', '');
        
        await links[links.length - 1].click();
        await expect(BoardView.status).toHaveText(statusName, { containing: true });
        await browser.back();
        await BoardView.board.click()


    })})

describe('Documents test', () => {
    it('bring to documents', async () => {
        await CaseDocuments.dashboard.click()
        await MyCases.allGridRows[0].doubleClick()
        await CaseDocuments.caseDocumentsButton.click()
    })  
    it('upload', async () => {
        const fileName = path.basename(CaseDocuments.filePath)
        await CaseDocuments.fileUpload.addValue(CaseDocuments.filePath)
        await expect(CaseDocuments.fileName).toHaveText(fileName, { containing: true });
    })
    it('other options', async () => {
        await CaseDocuments.moreButton.click()
        await CaseDocuments.buttons(CaseDocuments.actions[0]).click()
    

        await LoginPage.logout()
    })})




    
    