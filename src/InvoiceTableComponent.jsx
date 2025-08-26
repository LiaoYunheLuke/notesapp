import React from "react";

async function getInvoiceJson(invoiceId) {
  let restUrl =
    "https://6tru1s3cyk.execute-api.ap-southeast-1.amazonaws.com/dev/invoice?period=202508";
  restUrl = restUrl + "&filename=invoice" + invoiceId + ".json";

  try {
    const response = await fetch(restUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "X-API-Key": "8hvJuziUDH76cVuEUGVVw50uy3GZ69BF2YndH427",
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log("Data from external API:", JSON.stringify(data));
    return JSON.stringify(data);
    // Process the received data here
  } catch (error) {
    console.error("Error fetching data:", error);
    // Handle errors, e.g., display an error message to the user
  }
}

const InvoiceTableComponent = () => {
  const data = [
    {
      id: 1,
      invoiceNo: "ESG-SUI-CY2025-00001",
      invoiceAmount: 2125.01,
      supplier: "Two Paradise Pte Ltd",
      category: "Marketing & Events",
      inVoiceDate: "30/4/2025",
      status: "pass",
      workflow: "View",
    },
    {
      id: 2,
      invoiceNo: "ESG-SUI-CY2025-00002",
      invoiceAmount: 31365.08,
      supplier: "LOCALSIGN.IN PTE. LTD.",
      category: "Licences",
      inVoiceDate: "15/4/2025",
      status: "failed",
      workflow: "View",
    },
    {
      id: 3,
      invoiceNo: "ESG-SUI-CY2025-00003",
      invoiceAmount: 25179.82,
      supplier: "ALIMAMA SINGAPORE",
      category: "Marketing & Events",
      inVoiceDate: "6/4/2025",
      status: "failed",
      workflow: "View",
    },
    {
      id: 4,
      invoiceNo: "ESG-SUI-CY2025-00004",
      invoiceAmount: 5800.06,
      supplier: "WILD WILD PTE. LIMITED",
      category: "Tickets",
      inVoiceDate: "30/4/2025",
      status: "pass",
      workflow: "View",
    },
    {
      id: 5,
      invoiceNo: "ESG-SUI-CY2025-00005",
      invoiceAmount: 3139.42,
      supplier: "Skyhub Ltd",
      category: "Services Subscription",
      inVoiceDate: "17/4/2025",
      status: "failed",
      workflow: "View",
    },
    {
      id: 6,
      invoiceNo: "ESG-SUI-CY2025-00006",
      invoiceAmount: 2567.59,
      supplier: "Gevyou PTD. LTD.",
      category: "Cloud Subscription",
      inVoiceDate: "18/4/2025",
      status: "failed",
      workflow: "View",
    },
  ];

  const hanndleInvoiceJsonPopup = async (invoiceId) => {
    let content = await getInvoiceJson(invoiceId);
    console.log("content: " + content);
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
            Text content extracted from <a href="https://pdfobject.com/pdf/sample.pdf">orignal invoice document</a> using AISay: 
             <br> <p>
            <div class="content">
              ${content}
            </div>
          </body>
        </html>
      `);
      popup.document.close();
    }
  };

  const handleOpenPopup = async (content) => {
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
            <th style={cellStyle}>Inovice Amount</th>
            <th style={cellStyle}>Supplier</th>
            <th style={cellStyle}>Spend Category</th>
            <th style={cellStyle}>Approved Date</th>
            <th style={cellStyle}> Status</th>
            <th style={cellStyle}>Workflow Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((invoice) => (
            <tr key={invoice.id}>
              <td style={cellStyle}>{invoice.id}</td>
              <td style={cellStyle}>
                <a
                  id="myLink"
                  title="Click to do something"
                  href="#"
                  onClick={() => {
                    hanndleInvoiceJsonPopup(invoice.id);
                  }}
                >
                  {invoice.invoiceNo}
                </a>
              </td>
              <td style={numStyle}>{invoice.invoiceAmount}</td>
              <td style={cellStyle}>{invoice.supplier}</td>
              <td style={cellStyle}>{invoice.category}</td>
              <td style={cellStyle}>{invoice.inVoiceDate}</td>

              <td style={cellStyle}>
                <button
                  onClick={() =>
                    handleOpenPopup(`
            <h2>Validation Activities</h2>
            <ul>
              <li>2025-08-16 14:23: Validating supporting document: pass</li>
              <li>2025-08-16 14:23: Validating approval: pass</li>
              <li>2025-08-16 14:24: Validating invoice amout: failed: Reason: Invoice amouot 352.00 does not match S$ claim value S$325.00 </li>
            </ul>
          `)
                  }
                  className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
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
              <li>2025-08-16 14:25: Awaiting officer update</li>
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

const numStyle = {
  border: "1px solid #ddd",
  padding: "8px",
  textAlign: "right",
};

export default InvoiceTableComponent;
