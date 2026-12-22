module smoke;
  bit clk, sample_valid, reg_wr_en, reg_rd_en;
  logic rst_n = 0;
  logic [15:0] sample_data;
  logic [4:0] reg_addr;
  logic [31:0] reg_wdata;
  wire [31:0] reg_rdata;
  wire irq;
  sensor_fifo dut(.*);
  always #5 clk = ~clk;
  task automatic cycle(input logic [4:0] addr, input bit wr, rd, valid,
                       input logic [15:0] data, input logic [31:0] expected);
    @(negedge clk);
    rst_n = 1;
    reg_addr = addr;
    reg_wr_en = wr;
    reg_rd_en = rd;
    sample_valid = valid;
    reg_wdata = data;
    sample_data = data;
    @(posedge clk);
    if (rd) begin
      $display("%0t %02h %08h", $time, addr, reg_rdata);
      if (reg_rdata !== expected) $fatal(1, "read mismatch");
    end
  endtask
  initial begin
    cycle(4,0,1,0,0,1);
    cycle(0,1,0,0,1,0);
    cycle(0,0,1,0,0,1);
    cycle(0,0,0,1,16'h11,0);
    cycle(0,0,0,1,16'h22,0);
    cycle(4,0,1,0,0,512);
    cycle(4,0,1,0,0,512);
    cycle(8,0,1,0,0,17);
    cycle(4,0,1,0,0,256);
    cycle(8,0,1,0,0,34);
    cycle(4,0,1,0,0,1);
    cycle(16,0,1,0,0,1);
    cycle(16,1,0,0,1,0);
    cycle(16,0,1,0,0,0);
    $finish;
  end
endmodule
