import {
  Paper,
  styled,
  Table,
  TableBody,
  TableCell,
  tableCellClasses,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { Link } from "react-router-dom";

const GridView = (param) => {
  const { data, links } = param;
  if (!data || data.length === 0) return <div>No data available</div>;
  let columns = [];

  const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
      backgroundColor: theme.palette.secondary.main,
      color: theme.palette.common.black,
    },
    [`&.${tableCellClasses.body}`]: {
      fontSize: 14,
    },
  }));

  const StyledTableRow = styled(TableRow)(({ theme }) => ({
    "&:nth-of-type(even)": {
      backgroundColor: theme.palette.secondary.light,
    },
    // hide last border
    "&:last-child td, &:last-child th": {
      border: 0,
    },
  }));

  let getMaxLengthContentForColumn = (data, key) => {
    let maxLength = key.length;
    data.map((row) => {
      const contentLength = String(row[key]).length;
      if (contentLength > maxLength) {
        maxLength = contentLength;
      }
    });
    return maxLength;
  };

  data.map((row) => {
    Object.keys(row).map((key) => {
      if (!columns.find((col) => col.field === key)) {
        columns.push({
          field: key,
          headerName: key.charAt(0).toUpperCase() + key.slice(1),
          width: getMaxLengthContentForColumn(data, key) * 10,
        });
      }
    });
  });

  let rows = data.map((item, index) => ({ ...item }));

  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 300 }} aria-label="customized table">
        <TableHead>
          <StyledTableRow>
            {columns.map((col) => (
              <StyledTableCell key={col.field} sx={{ width: col.width }}>
                {" "}
                {col.headerName}{" "}
              </StyledTableCell>
            ))}
          </StyledTableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <StyledTableRow key={row.name}>
              {columns.map((col) =>
                row[col.field] instanceof Array ? (
                  // internal Grid View for arrays
                  <StyledTableCell key={col.field}>
                    <TableContainer component={Paper}>
                      <Table sx={{ minWidth: 200 }} aria-label="nested table">
                        <TableHead>
                          <StyledTableRow>
                            {row[col.field].length > 0 &&
                              Object.keys(row[col.field][0]).map((subKey) => (
                                <StyledTableCell key={subKey}>
                                  {subKey.charAt(0).toUpperCase() +
                                    subKey.slice(1)}
                                </StyledTableCell>
                              ))}
                          </StyledTableRow>
                        </TableHead>
                        <TableBody>
                          {row[col.field].map((subRow, subIndex) => (
                            <StyledTableRow key={subIndex}>
                              {Object.keys(subRow).map((subKey) =>
                                links.find((link) => link.col === subKey) ? (
                                  <StyledTableCell key={subKey}>
                                    <Link
                                      to={
                                        links.find(
                                          (link) => link.col === subKey
                                        ).to
                                      }
                                    >
                                      {String(subRow[subKey])}
                                    </Link>
                                  </StyledTableCell>
                                ) : (
                                  <StyledTableCell key={subKey}>
                                    {String(subRow[subKey])}
                                  </StyledTableCell>
                                )
                              )}
                            </StyledTableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </StyledTableCell>
                ) : (
                  <StyledTableCell key={col.field}>
                    {links.find((link) => link.col === col.field) ? (
                      <Link
                        to={links.find((link) => link.col === col.field).to}
                      >
                        {String(row[col.field])}
                      </Link>
                    ) : (
                      String(row[col.field])
                    )}
                  </StyledTableCell>
                )
              )}
            </StyledTableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
export default GridView;
