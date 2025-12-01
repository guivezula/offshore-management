import React from "react";

type Column<T> = {
  key: keyof T & string;
  header: string;
  render?: (row: T) => React.ReactNode;
};

export function Table<T>({
  columns,
  data,
  loading,
}: {
  columns: Column<T>[];
  data: T[];
  loading?: boolean;
}) {
  return (
    <>
      {loading ? (
        <div className="p-4 text-center">Loading...</div>
      ) : data.length === 0 ? (
        <div className="p-4 text-center text-gray-500">No data available</div>
      ) : (
        <table className="min-w-full text-sm">
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.key} className="text-left p-2">
                  {c.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, idx) => (
              <tr key={idx} className="border-t">
                {columns.map((c) => (
                  <td key={c.key} className="p-2 align-top">
                    {c.render ? c.render(row) : (row as any)[c.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
