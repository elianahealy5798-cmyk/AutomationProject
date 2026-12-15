import { $ } from '@wdio/globals'

class CaseDocuments{
    get dashboard () {
        return $(`button[data-testid="vert-nav-dashboard"]`)
    }

    get caseDocumentsButton () {
        return $('button[value="caseDocuments"]'); 
    } 

    get uploadButton () {
        return $('button[data-testid="documents-upload-btn"]'); 
    } 

    get moreButton () {
        return $('button[data-testid="documents-more-options-button"]'); 
    } 

    get deletedButton () {
        return $('div[data-testid="view-edit-case-delete-menu-item"]')
    }


    buttons(action){
        return $(`div[data-testid="documents-${action}"]`)
    }

    actions = [`refresh-btn`, `admin-actions-submenu`, `purge-selected-btn`, `restore-selected-btn`]

    get fileUpload() {
        return $(`input[type="file"]`)
    }

    get fileName() {
        return $$(`button.fui-Link`)
    }
    
    filePath = `F:\\uploadTest\\test.txt`
   // /Volumes/STUFF/uploadTest/test.txt for mac, files come from my thumbdrive
}

export default new CaseDocuments();

