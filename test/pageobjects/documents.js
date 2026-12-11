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

    get refreshButton () {
        return $('div[data-testid="documents-refresh-btn"]')
    }

    get adminButton () {
        return $('div[data-testid="documents-admin-actions-submenu"]')
    }

    get deletedButton () {
        return $('div[data-testid="view-edit-case-delete-menu-item"]')
    }

    get purgeButton () {
        return $('div[data-testid="documents-purge-selected-btn"]')
    }

    get restoreButton () {
        return $('div[data-testid="documents-restore-selected-btn"]')
    }

    get fileUpload() {
        return $(`input[type="file"]`)
    }

    
    
}

export default new CaseDocuments();

