// Immediately Invoked Function Expressions (IIFE)

// Basic Polyfill of AbortController
if (typeof AbortController === "undefined") {
    window.AbortController = class AbortController {
        constructor() {
            this.signal = {
                aborted: false
            }
        }

        abort() {
            this.signal.aborted = true
        }
    }
}

(() => {
    const dangerousButton = document.getElementById("dangerousbutton");
    const dialog = document.getElementById("dialog");
    const dialogTitle = dialog.querySelector("#title");
    const dialogContent = dialog.querySelector("#content");
    const dialogOK = dialog.getElementsByClassName("okBtn")[0];
    const dialogCancel = dialog.getElementsByClassName("cancelBtn")[0];
    let dialogStage = 0;
    let currentTyping = null;

    async function typeText(text) {
        // Halt any ongoing typing.
        const controller = new AbortController()

        if (currentTyping) {
            currentTyping.abort("Interupted")
        }

        currentTyping = controller;

        // Start typing

        dialogContent.textContent = "";
    
        for (const char of text) {
            if (controller.signal.aborted) return;

            dialogContent.textContent += char;
            await new Promise((r) => setTimeout(r, 50))
        }
    }

    dialogOK.addEventListener('click', function (e) {
        if (currentTyping) {
            currentTyping.abort("Cancelled")
        }

        switch (dialogStage) {
            case 0: {
                dialogStage = 1;
                dialogTitle.innerText = "Google Play"
                typeText("Do you want to redeem $100 Google Play Giftcard?")
                dialogCancel.style.display = "";
                dialogOK.childNodes[2].nodeValue = "Yes";
                break;
            }

            case 1: {
                dialogStage = 2;
                dialogTitle.innerText = "Microsoft Tech Support"
                typeText("NOOO SIR! WHY DID YOU REDEEM IT?")
                dialogCancel.style.display = "none";
                dialogOK.childNodes[2].nodeValue = "OK";
                break;
            }

            default: {
                dialog.style.display = "none";
            }
        }
    })

    dialogCancel.addEventListener('click', function (e) {
        if (currentTyping) {
            currentTyping.abort("Cancelled")
        }
        dialog.style.display = "none";
    })
    
    // Equivalent to onclick attribute, just you can have multiple event listeners.
    dangerousButton.addEventListener('click', function (e) {
        dialogStage = 0;
        dialogTitle.innerText = "Microsoft Tech Support"
        typeText("DO NOT REDEEM THE CARD! NOO SIR, NOO!")
        dialogCancel.style.display = "none";
        dialogOK.childNodes[2].nodeValue = "OK";
        dialog.style.display = "";
        /*alert("DO NOT REDEEM THE CARD SER!")
        if (confirm("Do you want to redeem the google giftcard?")) {
            alert("NOOO! WHY DID YOU REDEEM IT?")
        }*/
    })
})();