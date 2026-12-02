import { browser,expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'
import MyCases from '../pageobjects/myCases.page.js'
import CaseDocuments from '../pageobjects/documents.page.js'
import BoardView from '../pageobjects/board.page.js'
import MyLogin from '../pageobjects/mylogin.page.js'

describe('login', () => {
    it('should function', async () => {
        await browser.deleteAllCookies()
        await LoginPage.open();
        await LoginPage.login(MyLogin.username, MyLogin.password); //Replace inside () with `yourusername, yourpassword`
    })})
describe('MyCases test', () => {
    it('should function', async () => {
        await MyCases.createCase.click()
        await expect(browser).toHaveUrl('https://app.thecasework.com/case/new')
        await browser.back();
/*
Test steps
Cases listed bring to right case
Clicking anywhere else on that row
Scrolling the list 
Click under My Cases where a case would be if the box was longer
Expected Test Step Results
Corresponding case to one clicked is brought up
Clicking only highlight case for a second, Double clicking brings up corresponding case
The list of cases scroll, showing the other cases that were hidden
The case isn’t able to be clicked

*/

//        await LoginPage.logout();
        await MyCases.textBox.setValue(`r`)
        await expect().toHaveText('%r%')
        // children in case row group have r --not by case type or status?--
        //then repeat for each thing

/*
        searchbox

        reordering tabs
        */
       await headers[0].gettext()
    })})

describe('Board test', () => {
    it('should function', async () => {
        await BoardView.goToBoard()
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
Test steps
Grab a case and remaining in the same column, move it 
Grab a case and move it anywhere besides any of the columns
While the case is updating statuses from moving columns, click and drag the same case
Repeat step 3 with a case besides the one being updated
Click a column or inside it, not a case
Expected Test Step Results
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
Test Steps
Click the name of any case
Click on document tab
Click upload button
Choose any type of file to upload
Expected Test Step Results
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
     })})




    
    