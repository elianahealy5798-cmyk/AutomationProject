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

    get fileName() {
        return $$(`button.fui-Link`)
    }
    
    first = `/Volumes/STUFF/uploadTest/test.txt`   //D:\\STUFF\\test.txt for windows 
    second = `/Volumes/STUFF/uploadTest/big.txt`
    third = `/Volumes/STUFF/uploadTest/ding.json`
    fourth = `/Volumes/STUFF/uploadTest/four.gif`
    fifth = `/Volumes/STUFF/uploadTest/geno.mp4`
    sixth = `/Volumes/STUFF/uploadTest/scratchcat.png`
    validPaths = [this.first, this.second, this.third, this.fourth, this.sixth]
    badPath = [this.fifth]
    bothPaths = [...this.validPaths, ...this.badPath]
    //oined = this.paths.join(`\n`)
    
}

export default new CaseDocuments();

