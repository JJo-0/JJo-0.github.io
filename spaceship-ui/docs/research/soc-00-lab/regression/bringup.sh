iverilog -g2012 -o rtl sensor_fifo.sv smoke.sv
vvp rtl > rtl.log
iverilog -g2012 -o net gates.v smoke.sv
vvp net > synth.log
diff -u rtl.log synth.log
