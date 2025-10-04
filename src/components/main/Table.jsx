import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Table = () => {
  return (
    <div className="container py-5">
      <div className="mil-mb-30">
        <div className="mil-complex-text justify-content-center mil-up">
          <h2
            className={`mil-h2 mil-muted mil-center text-orange `}
            data-aos="fade-down"
            data-aos-delay={200}
          >
            <span className="mil-thin">Proposed</span> Integrated Steel Plant
          </h2>
        </div>
        <p
          className="mt-3"
          data-aos="fade-down"
          data-aos-delay={200}
          style={{ textAlign: "center" }}
        >
          This table presents the Proposed Integrated Steel Plant at Tanzania
          DSL, detailing the plant configuration, productivity of equipment,
          captive power generation, and power requirements for different units.
          It includes data for DRI plants, AFBC boilers, power plants, furnaces,
          rolling mills, and CCM units, along with their monthly production
          capacities. The table also highlights the total power requirement of
          51.5 MW, specifying that 39.5 MW will be outsourced, while 12 MW will
          be generated internally through captive generation.
        </p>
      </div>
      <div className="table-responsive" data-aos="zoom-in" data-aos-delay={400}>
        <table className="table table-bordered text-center">
          <thead
            className="table-danger"
            style={{ backgroundColor: "#212B63" }}
          >
            <tr>
              <th className="bg-blue"></th>
              <th className="bg-blue"></th>
              <th className="bg-blue"></th>
              <th className="bg-blue"></th>
            </tr>
            <tr>
              <th className="bg-blue">
                PLANT CONFIGURATION
                <br /> PARTICULARS{" "}
              </th>
              <th className="bg-blue">PRODUCTIVITY OF EQUIPMENT</th>
              <th className="bg-blue">CAPTIVE GENERATION</th>
              <th className="bg-blue">POWER REQUIRE</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>DRI PLANT</td>
              <td>100 TPD CAPACITY KILN X 4 NOS</td>
              <td>14000 MT/MONTH</td>
              <td>1.5 MW</td>
            </tr>
            <tr>
              <td>AFBC BOILER</td>
              <td>20 TON AFBC BOILER</td>
              <td>4 MW OPTIMUM GENERATION</td>
              <td>0.5 MW</td>
            </tr>
            <tr>
              <td>POWER PLANT</td>
              <td>40 TON WHRB BOILER TURBINE 12 MW</td>
              <td>8 MW CPP MAX GENERATION</td>
              <td>1 MW</td>
            </tr>
            <tr>
              <td>FURNACE</td>
              <td>15 MT*6 NOS 36 MW</td>
              <td>30000 MT/MONTH CAPACITY</td>
              <td>34 MW</td>
            </tr>
            <tr>
              <td>FURNACE AUXILIARY POWER</td>
              <td></td>
              <td></td>
              <td>2 MW</td>
            </tr>
            <tr>
              <td>Ladle Reheating Furnace (LRF)</td>
              <td>20 MT CAPACITY WITH 2.5 MW</td>
              <td></td>
              <td>2.5 MW</td>
            </tr>
            <tr>
              <td>CCM 1- 5/9 METER RADIUS</td>
              <td>18000 MT/MONTH CAPACITY</td>
              <td>18000 MT/MONTH CAPACITY</td>
              <td></td>
            </tr>
            <tr>
              <td>CCM 2-4/7 METER RADIUS</td>
              <td>12000 MT/MONTH CAPACITY</td>
              <td>12000 MT/MONTH CAPACITY</td>
              <td></td>
            </tr>
            <tr>
              <td>ROLLING MILL 1</td>
              <td>TMT 12000MT/MONTH CAPACITY</td>
              <td>12000 MT/MONTH CAPACITY</td>
              <td>4.0 MW</td>
            </tr>
            <tr>
              <td>ROLLING MILL 2</td>
              <td>STRUCTURE MILL (ANGLE AND CHANNEL)5000 MT/MONTH CAPACITY</td>
              <td>5000 MT/MONTH CAPACITY</td>
              <td>2 MW</td>
            </tr>
            <tr>
              <td>ROLLING MILL 3</td>
              <td>SQUARE AND FLAT 3000 MT /MONTH CAPACITY</td>
              <td>3000 MT/MONTH CAPACITY</td>
              <td>1.8 MW</td>
            </tr>
            <tr>
              <td>ROLLING MILL 4</td>
              <td>MS SHEET 5000 MT/MONTH CAPACITY(PATRA)</td>
              <td>5000 MT/MONTH CAPACITY</td>
              <td>2 MW</td>
            </tr>
            <tr>
              <td></td>
              <td></td>
              <td className="bg-warning-o fw-bold">TOTAL POWER REQUIRE</td>
              <td className="bg-warning-o fw-bold">51.5 MW</td>
            </tr>
            <tr>
              <td></td>
              <td></td>
              <td className="bg-warning-o fw-bold">OUT SOURCE POWER REQUIRE</td>
              <td className="bg-warning-o fw-bold">39.5 MW</td>
            </tr>
            <tr>
              <td></td>
              <td></td>
              <td className="bg-warning-o fw-bold">CAPTIVE GENERATION</td>
              <td className="bg-warning-o fw-bold">12 MW</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;
