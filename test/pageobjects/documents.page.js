import { $ } from '@wdio/globals'
import Page from './page.js';

class CaseDocuments extends Page {
    get caseDocumentsButton () {
        return $('button[value="caseDocuments"]'); // 
    } 

     get uploadButton () {
        return $('button[data-testid="documents-upload-btn"]'); // 
    } 

     get moreButton () {
        return $('button[data-testid="documents-more-options-button"]'); // 
    } 

    get idkyet() {
        return $$('[data-testid^="vert-nav-recent-case-"]');
    }

}

export default new CaseDocuments();

