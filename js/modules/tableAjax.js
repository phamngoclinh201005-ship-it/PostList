export const sortState = { col: 'id', order: 'asc' };

export function buildAjax() {
    return function (data, callback) {
        const col = $('#columnSelect').val();
        const keyword = $('#customSearchInput').val();

        let filterParams = {};
        if (keyword) {
            if (col === '0') filterParams['id_like'] = keyword;
            else if (col === '1') filterParams['title_like'] = keyword;
            else if (col === '2') filterParams['body_like'] = keyword;
        }
        filterParams['_sort'] = sortState.col;
        filterParams['_order'] = sortState.order;

        $.ajax({
            url: 'https://jsonplaceholder.typicode.com/posts',
            data: filterParams,
            success: function (allData) {
                const total = allData.length;
                const queryParams = {
                    ...filterParams,
                    _page: (data.start / data.length) + 1,
                    _limit: data.length
                };
                $.ajax({
                    url: 'https://jsonplaceholder.typicode.com/posts',
                    data: queryParams,
                    success: function (json) {
                        callback({ recordsTotal: total, recordsFiltered: total, data: json });
                    },
                    error: function () {
                        callback({ recordsTotal: 0, recordsFiltered: 0, data: [] });
                    }
                });
            },
            error: function () {
                callback({ recordsTotal: 0, recordsFiltered: 0, data: [] });
            }
        });
    };
}