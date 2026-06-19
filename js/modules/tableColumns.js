import { checkIsRead } from './readStatus.js';

export function getColumns() {
    return [
        {
            data: 'id',
            title: '<div style="display:flex; align-items:center; gap:4px; white-space:nowrap;">ID <button class="btn-sort" data-col="id">↕</button></div>',
            orderSequence: []
        },
        {
            data: 'title',
            title: '<div style="display:flex; align-items:center; gap:4px; white-space:nowrap;">Tiêu đề <button class="btn-sort" data-col="title">↕</button></div>',
            orderSequence: []
        },
        { data: 'body', title: 'Nội dung' },
        {
            data: null,
            title: 'Hành động',
            orderable: false,
            searchable: false,
            render: function (data, type, row) {
                const isRead = checkIsRead(row.id);
                return `
                    <div class="action-buttons">
                        <button class="btn-read ${isRead ? 'is-read' : ''}" data-id="${row.id}">
                            ${isRead ? '✓ Đã đọc' : '○ Chưa đọc'}
                        </button>
                        <button class="btn-view" data-id="${row.id}">
                            👁 Xem
                        </button>
                    </div>
                `;
            }
        }
    ];
}