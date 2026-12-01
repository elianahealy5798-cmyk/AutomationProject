import { $ } from '@wdio/globals'
import Page from './page.js';

class MyCases extends Page {
    get createCase () {
        return $('button[data-testid="link-button-Create Case"]')
    }

    



}

export default new MyCases();

