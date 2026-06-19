import { initModalEvents } from './modules/modal.js';
import { buildAjax } from './modules/tableAjax.js';
import { getColumns } from './modules/tableColumns.js';
import { initTableEvents } from './modules/tableEvents.js';
import { checkIsRead } from './modules/readStatus.js';

$(document).ready(function () {
    initModalEvents();

    const table = $('#postsTable').DataTable({
        processing: true,
        serverSide: true,
        ajax: buildAjax(),
        dom: '<"top-controls"l<"custom-search-wrapper">>rt<"bottom"ip>',
        columns: getColumns(),
        createdRow: function (row, data) {
            if (checkIsRead(data.id)) {
                $(row).addClass('is-read');
            }
        }
    });

    $('.custom-search-wrapper').html(`
        <div class="custom-search">
            <select id="columnSelect">
                <option value="0">ID</option>
                <option value="1">Tiêu đề</option>
                <option value="2">Nội dung</option>
            </select>
            <input type="text" id="customSearchInput" placeholder="Tìm kiếm...">
        </div>
    `);

    $('#customSearchInput').on('keyup', function () {
        table.search($(this).val()).draw();
    });

    initTableEvents(table);
});