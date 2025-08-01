jQuery(
	function($){
		try {
			// Fix tabs
			$('.et_pb_dmb_code_snippet pre code').each(function() {
				if ($(this).attr('data-tabsize')) {
					
					// get module tab size
					var tabSize = $(this).attr('data-tabsize'); 
					
					// Set tab width via CSS where supported
					$(this).css('tab-size', tabSize.toString()); 
					
					// Otherwise, replace tab with required number of spaces
					var e = document.createElement('i');
					if(e.style.tabSize !== '' && e.style.MozTabSize !== '' && e.style.oTabSize !== '') {
						$(this).text($(this).text().replace(/\t/g, repeat(" ", tabSize)));
					}
				}
			});
			function repeat(st, n) {
			   var s = "";
			   while (--n >= 0) {
				 s += st
			   }
			   return s;
			}
			
			// Highlight code and make module visible
			$('.et_pb_dmb_code_snippet pre code').each(function(i, block) {
				hljs.highlightBlock(block);
                
                // Wrap text nodes in spans so they can be styled
                $(this).contents().filter(function() {
                    return this.nodeType === 3 && $.trim(this.nodeValue) !== '';
                }).wrap('<span class="hljs-text-node"></span>'); 

                // Make highlight js output splitable into lines
                var openTags = [];
                $(this).html($(this).html().replace(/(<span [^>]+>)|(<\/span>)|(\n)/g, function (match) {
                    if (match === "\n") {
                        return "</span>".repeat(openTags.length) + "\n" + openTags.join("");
                    } 
                    if (match === "</span>") {
                        openTags.pop();
                    } else {
                        openTags.push(match);
                    }
                    return match;
                }));

                // For any nodes with the .hljs-attr class, add the .hljs-attribute class too, unless the stylesheet is one that styles these differently
                $(this).closest('pre').not('.github-gist,.googlecode,.gruvbox-dark,.gruvbox-light,.railscasts,.xcode').find('.hljs-attr').each(function() {
                    $(this).addClass('hljs-attribute');
                });

                // Improvements for python tokenization
                var $python = $(this).filter('.python');
                $python.find('.hljs-keyword').each(function() {
                    if ($(this).text() === 'True' || $(this).text() === 'False' || $(this).text() === 'None') {
                        $(this).addClass('hljs-literal');
                    }
                });
                $python.find('.hljs-text-node').each(function() {
                    $(this).html($(this).html().replace(/(\w+)\(/g, "<span class='hljs-function'><span class='hljs-title'>$1</span></span>("));
                });

                 
                // Split into lines
                var lines = $(this).html().split("\n");
                var lineContent = "";
                for (var i = 0; i < lines.length; i++) {
                    lineContent += "<tr data-line-number="+(i + 1)+"><td class='hljs-line-number'>" + (i + 1) + "</td><td class='hljs-line'>" + lines[i] + "</td></tr>";
                }
                $(this).html('<table class="hljs-table"><colgroup><col span="1" class="hljs-line-numbers"></colgroup>' + lineContent + "</table>");

			});
			$('.et_pb_dmb_code_snippet, .et_pb_dmb_code_snippet pre code').css('visibility', 'visible');
		}
		catch(err){
			
		}
	}
);