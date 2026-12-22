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
  integer f, n = 0, fields;
  logic [31:0] expected;
  logic line;
  initial begin
    f = $fopen("vectors.txt", "r");
    if (!f) $fatal(1, "missing vectors");
    while (!$feof(f)) begin
      @(negedge clk);
      rst_n = 1;
      fields = $fscanf(f,"%d %d %d %d %d %d %d %d\n",
          reg_addr,reg_wr_en,reg_rd_en,sample_valid,
          reg_wdata,sample_data,expected,line);
      if (fields != 8) $fatal(1, "bad vector");
      @(posedge clk);
      if (reg_rd_en && reg_rdata !== expected)
        $fatal(1, "read %0d expected %h got %h", n, expected, reg_rdata);
      #1;
      if (irq !== line) $fatal(1, "irq %0d", n);
      n = n + 1;
    end
    if (n != 4115) $fatal(1, "incomplete run");
    $display("PASS %0d",n);
    $finish;
  end
endmodule
