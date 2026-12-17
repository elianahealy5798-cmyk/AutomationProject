import { $ } from '@wdio/globals'
import MyCases from '../pageobjects/myCases.js'
import path from 'path';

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

    get fileName() {
        return $$(`button.fui-Link`)
    }
    divactions = [`refresh-btn`, `admin-actions-submenu`, `purge-selected-btn`, `restore-selected-btn`]

    buttonActions = [`vert-nav-dashboard`, `documents-upload-btn`, `documents-more-options-button`]
    buttons(buttonActions) {
        return $(`button[data-testid="${buttonActions}"]`)
    }
    divButtons(divActions){
        return $(`div[data-testid="documents-${divActions}"]`)
    }

    

    filePath = `/Volumes/STUFF/uploadTest/test.txt`
    // /Volumes/STUFF/uploadTest/test.txt for mac, files come from my thumbdrive

    fileName = path.basename(this.filePath) 

    async documentGo () {
        await this.buttons(this.buttonActions[0]).click()
        await MyCases.allGridRows[0].doubleClick()
        await this.caseDocumentsButton.click()
    }

    async upload () {
        await this.fileUpload.addValue(this.filePath)
    }

    async buttonActions () {
        await this.buttons(this.buttonActions[2]).click()
        await this.divButtons(this.divActions[0]).click()
    }
}
        

export default new CaseDocuments();

