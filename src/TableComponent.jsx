import React, { useState } from "react";

const TableComponent = () => {
  const data = [
    {
      id: 1,
      invoiceNo: "ESG-SUI-CY2025-00001",
      supplier: "Two Paradise Pte Ltd",
      inVoiceDate: "30/4/2025",
      status: "pass",
      workflow: "-",
    },
    {
      id: 2,
      invoiceNo: "ESG-SUI-CY2025-00002",
      supplier: "LOCALSIGN.IN PTE. LTD.",
      inVoiceDate: "15/4/2025",
      status: "fail - Invoice no does not match",
      workflow: "Pending officer update",
    },
    {
      id: 3,
      invoiceNo: "ESG-SUI-CY2025-00003",
      supplier: "ALIMAMA SINGAPORE",
      inVoiceDate: "6/4/2025",
      status: "fail - Invoice amout not match",
      workflow: "Pending officer update",
    },
    {
      id: 4,
      invoiceNo: "ESG-SUI-CY2025-00004",
      supplier: "WILD WILD PTE. LIMITED",
      inVoiceDate: "30/4/2025",
      status: "pass",
      workflow: "-",
    },
    {
      id: 5,
      invoiceNo: "ESG-SUI-CY2025-00005",
      supplier: "Skyhub Ltd",
      inVoiceDate: "17/4/2025",
      status: "fail-Missing supporting document",
      workflow: "Pending officer update",
    },
    {
      id: 6,
      invoiceNo: "ESG-SUI-CY2025-00006",
      supplier: "Gevyou PTD. LTD.",
      inVoiceDate: "18/4/2025",
      status: "fail-Duplicate claim",
      workflow: "Pending officer update",
    },
  ];

  const invoiceExtract = {
    confidence: 0.8118888888888889,
    fields: {
      CustomerAddress: {
        value_type: "string",
        value: null,
        content: null,
        confidence: 0.877,
      },
      CustomerName: {
        value_type: "string",
        value: null,
        content: null,
        confidence: 0.291,
      },
      InvoiceDate: {
        value_type: "date",
        value: "24/04/2025",
        content: "24/04/2025",
        confidence: 0.97,
      },
      InvoiceId: {
        value_type: "string",
        value: "GSIV-25-04-42",
        content: "GSIV-25-04-42",
        confidence: 0.973,
      },
      Items: {
        value_type: "array",
        value: [
          {
            value_type: "object",
            value: {
              Amount: {
                value_type: "string",
                value: null,
                content: null,
                confidence: null,
              },
              Description: {
                value_type: "string",
                value: "Subscription to an Event Management System (EMS)",
                content: "Subscription to an Event Management System (EMS)",
                confidence: null,
              },
              Quantity: {
                value_type: "string",
                value: "23,100.0000",
                content: "23,100.0000",
                confidence: null,
              },
              TaxRate: {
                value_type: "string",
                value: null,
                content: null,
                confidence: null,
              },
              UnitPrice: {
                value_type: "float",
                value: 1,
                content: 1,
                confidence: null,
              },
              Unit: {
                value_type: "string",
                value: null,
                content: null,
                confidence: null,
              },
              ProductCode: {
                value_type: "string",
                value: null,
                content: null,
                confidence: null,
              },
              Date: {
                value_type: "date",
                value: null,
                content: null,
                confidence: null,
              },
            },
            content: null,
            confidence: null,
          },
        ],
        content: null,
        confidence: null,
      },
      VendorName: {
        value_type: "string",
        value: "GLOBALSIGN.IN PTE. LTD.",
        content: "GLOBALSIGN.IN PTE. LTD.",
        confidence: 0.791,
      },
      VendorAddress: {
        value_type: "string",
        value: "28 GENTING LANE#01-01PLATINUM 28 SINGAPORE 349585",
        content: "28 GENTING LANE#01-01PLATINUM 28 SINGAPORE 349585",
        confidence: 0.578,
      },
      AmountDue: {
        value_type: "string",
        value: null,
        content: null,
        confidence: 0.946,
      },
      DueDate: {
        value_type: "date",
        value: null,
        content: null,
        confidence: 0.916,
      },
      InvoiceTotal: {
        value_type: "float",
        value: 25179,
        content: 25179,
        confidence: 0.965,
      },
      SubTotal: {
        value_type: "float",
        value: 23100,
        content: 23100,
        confidence: 0.917,
      },
      BillingAddress: {
        value_type: "string",
        value: null,
        content: null,
        confidence: 0.94,
      },
      PaymentDetails: {
        value_type: "array",
        value: null,
        content: null,
        confidence: null,
      },
      PaymentTerm: {
        value_type: "string",
        value: "30 Days",
        content: "30 Days",
        confidence: 0.737,
      },
      PurchaseOrder: {
        value_type: "string",
        value: null,
        content: null,
        confidence: 0.937,
      },
      ShippingAddress: {
        value_type: "string",
        value: null,
        content: null,
        confidence: 0.891,
      },
      ShippingAddressRecipient: {
        value_type: "string",
        value: null,
        content: null,
        confidence: 0.912,
      },
      TotalTax: {
        value_type: "float",
        value: 2079,
        content: 2079,
        confidence: 0.857,
      },
      VendorTaxId: {
        value_type: "string",
        value: "200704830D",
        content: "200704830D",
        confidence: 0.519,
      },
      CustomerId: {
        value_type: "string",
        value: null,
        content: null,
        confidence: 0.951,
      },
      ServiceEndDate: {
        value_type: "date",
        value: null,
        content: null,
        confidence: 0.95,
      },
      ServiceStartDate: {
        value_type: "date",
        value: null,
        content: null,
        confidence: 0.948,
      },
      PreviousUnpaidBalance: {
        value_type: "string",
        value: null,
        content: null,
        confidence: 0.96,
      },
      VendorUen: {
        value_type: "string",
        value: null,
        content: null,
        confidence: 0.662,
      },
    },
    quota: "33 out of 1000 used.",
    request_id: "1ad5be11-9ba3-5d94-9367-df32e21b1398",
  };

  const handleOpenPopup = (content) => {
    const popup = window.open(
      "",
      "PopupWindow",
      "width=600,height=500,scrollbars=yes,resizable=yes"
    );

    if (popup) {
      popup.document.write(`
        <html>
          <head>
            <title>Popup Content</title>
            <style>
              body {
                font-family: Arial, sans-serif;
                background-color: #f9f9f9;
                padding: 20px;
                margin: 0;
              }
              .content {
                font-size: 16px;
                line-height: 1.6;
              }
            </style>
          </head>
          <body>
            <div class="content">
              ${content}
            </div>
          </body>
        </html>
      `);
      popup.document.close();
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Invoice Check for 2025 April</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ backgroundColor: "#f2f2f2" }}>
            <th style={cellStyle}>Seq</th>
            <th style={cellStyle}>Inovice No.</th>
            <th style={cellStyle}>Supplier</th>
            <th style={cellStyle}>Invoice Date</th>
            <th style={cellStyle}> Status</th>
            <th style={cellStyle}>Workflow Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((invoice) => (
            <tr key={invoice.id}>
              <td style={cellStyle}>{invoice.id}</td>
              <td style={cellStyle}>
                <a href="https://pdfobject.com/pdf/sample.pdf">
                  {invoice.invoiceNo}
                </a>
              </td>
              <td style={cellStyle}>{invoice.supplier}</td>
              <td style={cellStyle}>{invoice.inVoiceDate}</td>
              <td style={cellStyle}>
                <button
                  onClick={() => {
                    const jsonHTML = `<pre>${JSON.stringify(invoiceExtract, null, 2)}</pre>`;
                    handleOpenPopup(jsonHTML);
                  }}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                >
                  {invoice.status}
                </button>
              </td>
              <td style={cellStyle}>
               
                      <button
        onClick={() =>
          handleOpenPopup(`
            <h2>Workflow Activities</h2>
            <ul>
              <li>2025-08-16 14:23: Triggering AI Agent validating invoice completeness- completed</li>
              <li>2025-08-16 14:24: Sending email to officer john_tan@enterprisesg.govv.sg to request for supporting document-completed</li>
              <li>2025-08-16 14:25: Awaiting user officer</li>
            </ul>
          `)
        }
        className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
      >
        {invoice.workflow}
      </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const cellStyle = {
  border: "1px solid #ddd",
  padding: "8px",
  textAlign: "left",
};

export default TableComponent;
