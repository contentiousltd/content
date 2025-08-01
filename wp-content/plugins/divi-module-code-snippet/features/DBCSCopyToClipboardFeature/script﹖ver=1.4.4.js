jQuery(
    function ($) {

        addCopyToClipboardButton();

        function addCopyToClipboardButton() {
            $('.dbcs-clipboard-button')
                .click(function () {
                    var $button = $(this);
                    var code = $.map(
                        $button.closest('.dbcs-clipboard-enabled').find('code .hljs-line'),
                        function (element) {
                            return $(element).text()
                        })
                        .join("\n");
                    copyToClipboard(code);
                    displayCopiedMessage($button);
                });
        }

        function displayCopiedMessage($button) {
            var copied = 'dbcs-copied-to-clipboard';
            $button
                .addClass(copied)
                .delay(3000)
                .queue(function (next) {
                    $button.removeClass(copied);
                    next();
                });
        }

        function copyToClipboard(content) {
            var $temp = $("<textarea>");
            $("body").append($temp);
            $temp.val(content).select();
            document.execCommand("copy");
            $temp.remove();
        }
    }
);