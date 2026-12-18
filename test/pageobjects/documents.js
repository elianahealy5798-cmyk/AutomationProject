import { $ } from '@wdio/globals'
import MyCases from '../pageobjects/myCases.js'
import path from 'path';

const __dirname = import.meta.dirname;

class CaseDocuments {
    get caseDocumentsButton () {
        return $('button[value="caseDocuments"]'); 
    } 

    get deletedButton () {
        return $('div[data-testid="view-edit-case-delete-menu-item"]')
    }

    get fileUpload() {
        return $(`input[type="file"]`)
    }

    get fileonDocName() {
        return $(`button.fui-Link`)
    }

    divActions = [`refresh-btn`, `admin-actions-submenu`, `purge-selected-btn`, `restore-selected-btn`]
    buttonActions = [`vert-nav-dashboard`, `documents-more-options-button`]

    buttons(buttonActions) {
        return $(`button[data-testid="${buttonActions}"]`)
    }
    divButtons(divActions){
        return $(`div[data-testid="documents-${divActions}"]`)
    }

    testFile = path.resolve(__dirname, '..', 'testfiles', 'test.txt');
    fileName = path.basename(this.testFile)

    async documentGo () {
        await this.buttons(this.buttonActions[0]).click()
        await MyCases.allGridRows[0].doubleClick()
        await this.caseDocumentsButton.click()
    }

    async upload () {
        await this.fileUpload.addValue(this.testFile)
    }

    async actions () {
        await this.buttons(this.buttonActions[1]).click()
        await this.divButtons(this.divActions[0]).click()
    }
}
        

export default new CaseDocuments();

