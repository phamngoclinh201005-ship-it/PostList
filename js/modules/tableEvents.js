import { markAsRead, markAsUnread, checkIsRead } from './readStatus.js';
import { sortState } from './tableAjax.js';

export function initTableEvents(table) {
    $('#postsTable tbody').on('click', '.btn-read', function (e) {
        e.stopPropagation();
        const $btn = $(this);
        const id = parseInt($btn.data('id'));
        const $row = $btn.closest('tr');

        if ($btn.hasClass('is-read')) {
            markAsUnread(id);
            $btn.removeClass('is-read').html('○ Chưa đọc');
            $row.removeClass('is-read');
        } else {
            markAsRead(id);
            $btn.addClass('is-read').html('✓ Đã đọc');
            $row.addClass('is-read');
        }
    });
    $('#postsTable tbody').on('click', '.btn-view', function () {
        const id = parseInt($(this).data('id'));
        const post = table.rows().data().toArray().find(p => p.id === id);
        if (post) showPostDetail(post, table);
    });
    $('#postsTable').on('click', '.btn-sort', function (e) {
        e.stopPropagation();
        const col = $(this).data('col');

        if (sortState.col === col) {
            sortState.order = sortState.order === 'asc' ? 'desc' : 'asc';
        } else {
            sortState.col = col;
            sortState.order = 'asc';
        }

        $('.btn-sort').text('↕');
        $(this).text(sortState.order === 'asc' ? '↑' : '↓');
        table.ajax.reload();
    });
}

function showPostDetail(post, table) {
    const modal = document.getElementById('post-modal');
    const titleEl = document.getElementById('modal-title');
    const bodyEl = document.getElementById('modal-body');

    if (modal && titleEl && bodyEl) {
        titleEl.textContent = post.title;
        bodyEl.textContent = post.body;
        modal.classList.add('show');

        if (!checkIsRead(post.id)) {
            markAsRead(post.id);
            table.rows().nodes().to$().each(function () {
                const rowData = table.row(this).data();
                if (rowData && rowData.id === post.id) {
                    $(this).addClass('is-read');
                    $(this).find('.btn-read').addClass('is-read').html('✓ Đã đọc');
                }
            });
        }
    }
}