/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */

if (chrome.i18n.getMessage("localePath") === "/ja/") {
    location.replace(chrome.runtime.getURL("ja/options.html") + location.search + location.hash);
}
