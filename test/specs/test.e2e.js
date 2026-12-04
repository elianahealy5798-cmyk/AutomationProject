import { browser,expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'
import MyCases from '../pageobjects/myCases.page.js'
import CaseDocuments from '../pageobjects/documents.page.js'
import BoardView from '../pageobjects/board.page.js'
import MyLogin from '../pageobjects/mylogin.page.js'

describe('Login Page', () => {
    it('Logs in', async () => {
        await browser.deleteAllCookies()
        await LoginPage.open();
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
            //await MyCases.caseLink.click()
            //await browser.pause()
            //await browser.back();
            await row.doubleClick();
            //expect text to match cause idk what else to confimr
            //await browser.pause() 
            await browser.back();
    }})
    it('scroll to last case', async () => {
        const row = await MyCases.allGridRows
        const lastRow = row[row.length - 1]
        await lastRow.scrollIntoView();
        await expect(lastRow).toBeDisplayedInViewport();
    })
/*
Click under My Cases where a case would be if the box was longer
The case isn’t able to be clicked
/*
searchbox
reordering tabs
*/
    it('search filter', async () => {
        for (const filters of MyCases.filters) {
            await MyCases.xButton.click()
            await expect(MyCases.textBox).toHaveValue('')
            await MyCases.textBox.setValue(filters)

            //await expect(MyCases.allGridRows).toHaveValue(expect.stringContaining(filters))
            const names = await $$(MyCases.allGridRows).map(el => el.getText())
            return names.length > 0 && names.every(n => n.toLowerCase().includes(filters))
            //browser.pause()
        }

    })

       //await headers[0].gettext()
    })

describe('Board test', () => {
    it('should open board view', async () => {
        await BoardView.goToBoard()
        await browser.pause()
        const columnName = await BoardView.anyColumn.getText()

        for (const eachColumn of columnName)
            await BoardView.caseLinks.click();
            eachColumntext == `.fui-text` `"status:" "(currentcasestatus)"`

            await browser.back()
            await BoardView.board.click()
        
        await expect()

//        for loop
/*      checks name of column and stores it
        goes down list and clicks individual cases and matches status name
        await browser.back()
        await BoardView.board.click()
        does for each column

*/
/*
        clicks ellipsus
        checks status again
*/

/*
put into one column
Cases are all lined up in correct order and still clickable
empty status columns say No cases in small text
*/
        

// //         it('should demonstrate the dragAndDrop command', async () => {
// //     const elem = $('#someElem')
// //     const target = $('#someTarget')

// //     // drag and drop to other element
// //     await elem.dragAndDrop(target)

// //     // drag and drop relative from current position
// //     await elem.dragAndDrop({ x: 100, y: 200 })
// // })

/*

Grab a case and remaining in the same column, move it 
Grab a case and move it anywhere besides any of the columns
While the case is updating statuses from moving columns, click and drag the same case
Repeat step 3 with a case besides the one being updated
Click a column or inside it, not a case

The case remains in same column and can’t change order of cases in column
Same as step 1, if pulled outside the window, nothing happens or case code is pasted on text prompt 
The case can’t be dragged and being updating the status isn’t interrupted
The case updates alongside the other case that was dragged to a different status
Nothing happens

*/


     })})

 describe('Documents test', () => {
    it('should function', async () => {
        await 
        await expect()

/*

Click the name of any case
Click on document tab
Click upload button
Choose any type of file to upload

Corresponding case page is opened
Document tab is brought up
Your computer’s file explorer is open up
Depending on what is being uploaded

Click the … button 
Click Refresh documents  
Click the trashcan icon on a listed case 
Repeat step 1, press Admin Actions, then Delete Documents 
Click on a case and click Restore Selected
Repeat step ^, select a case, then click Purge Selected
The list disappears and reappears, reloading each file
The file no longer appears in the case documents list, increases the count by 1 in the Deleted Document of Admin Actions, and is now listed in Deleted Documents
A Deleted Documents window appears with the list of previously deleted files
The selected file is taken off the deleted documents list and on the Case Documents list
The file is permanently deleted with no way to restore through theCaseWork

*/
//         // await $('#file-upload').setFiles('/path/to/file.png')
//         // await $('#file-upload').setFiles(['/path/to/a.png', '/path/to/b.png'])
        await LoginPage.logout()
     })})




    
    