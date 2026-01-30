jQuery(function ($) {

    /* =====================================================
     * SAVE PRODUCT (AJAX)
     * ===================================================== */
    $(document).on('click', '.qpe-save', function () {

        const row = $(this).closest('tr');
        const btn = $(this);

        const data = {
            action: 'qpe_save_product',
            nonce: QPE.nonce,
            id: row.data('id'),
            title: row.find('.qpe-title').val() || '',
            price: row.find('.qpe-price').val() || '',
            sale: row.find('.qpe-sale').val() || '',
            excerpt: row.find('.qpe-excerpt').val() || '',
            external_url: row.find('.qpe-external-url').val() || '',
            button_text: row.find('.qpe-external-btn').val() || '',
            grouped_desc: row.find('.qpe-grouped-desc').val() || '',
            description: row.hasClass('qpe-variation')
                ? row.find('.qpe-variation-desc').val() || ''
                : '',
        };

        btn.prop('disabled', true).text(QPE.i18n.saving);

        $.post(QPE.ajax_url, data, function (res) {
            btn.prop('disabled', false).text('Lưu');

            if (!res.success) {
                alert(QPE.i18n.error);
                return;
            }

            btn.after('<span class="qpe-ok">✔</span>');
            setTimeout(() => {
                row.find('.qpe-ok').fadeOut(300, function () {
                    $(this).remove();
                });
            }, 800);
        });
    });

    /* =====================================================
     * PAGINATION (PARENT + CHILD)
     * ===================================================== */
    const perPage = 10;
    let currentPage = 1;

    const parents = $('.qpe-parent');
    const totalParents = parents.length;
    const totalPages = Math.ceil(totalParents / perPage);

    function renderPage(page) {
        currentPage = page;

        $('.qpe-parent, .qpe-child').hide();

        parents
            .slice((page - 1) * perPage, page * perPage)
            .each(function () {
                const parent = $(this);
                parent.show();

                $('.qpe-child[data-parent="' + parent.data('id') + '"]').show();
            });

        renderPageNumbers();

        $('.qpe-prev').prop('disabled', currentPage === 1);
        $('.qpe-next').prop('disabled', currentPage === totalPages);
    }

    function renderPageNumbers() {
        let html = '';

        for (let i = 1; i <= totalPages; i++) {
            html += `<button class="button qpe-page ${i === currentPage ? 'button-primary' : ''}" data-page="${i}">${i}</button>`;
        }

        $('.qpe-pages').html(html);
    }

    $(document)
        .on('click', '.qpe-page', function () {
            renderPage(parseInt($(this).data('page')));
        })
        .on('click', '.qpe-prev', function () {
            if (currentPage > 1) renderPage(currentPage - 1);
        })
        .on('click', '.qpe-next', function () {
            if (currentPage < totalPages) renderPage(currentPage + 1);
        });

    if (totalParents > perPage) {
        renderPage(1);
    }

});