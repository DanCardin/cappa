window.BENCHMARK_DATA = {
  "lastUpdate": 1797433704173,
  "repoUrl": "https://github.com/DanCardin/cappa",
  "entries": {
    "Benchmark": [
      {
        "commit": {
          "author": {
            "email": "ddcardin@gmail.com",
            "name": "Dan Cardin",
            "username": "DanCardin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0aa00e0d97ee753755a2dbbfa1d1f493d6a8a7aa",
          "message": "Merge pull request #297 from DanCardin/dc/bench-suite\n\nperf: Add cross library benchmarks of a real example.",
          "timestamp": "2026-12-11T20:27:41-05:00",
          "tree_id": "0fb72313d0602fedccc2cbcaf98cffd7694b0c1a",
          "url": "https://github.com/DanCardin/cappa/commit/0aa00e0d97ee753755a2dbbfa1d1f493d6a8a7aa"
        },
        "date": 1797038971633,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_arg_propagation.py::test_bench_parse_no_sub",
            "value": 960.4652872627051,
            "unit": "iter/sec",
            "range": "stddev: 0.00007774735515021242",
            "extra": "mean: 1.041162042253466 msec\nrounds: 284"
          },
          {
            "name": "benchmarks/bench_arg_propagation.py::test_bench_parse_with_sub",
            "value": 849.7817716068711,
            "unit": "iter/sec",
            "range": "stddev: 0.00010013232840378154",
            "extra": "mean: 1.1767727120212028 msec\nrounds: 757"
          },
          {
            "name": "benchmarks/bench_attr_docstring.py::test_bench_parse",
            "value": 642.6727939514393,
            "unit": "iter/sec",
            "range": "stddev: 0.0001230648374000566",
            "extra": "mean: 1.556001762345584 msec\nrounds: 324"
          },
          {
            "name": "benchmarks/bench_attr_docstring.py::test_bench_help",
            "value": 85.75704452673004,
            "unit": "iter/sec",
            "range": "stddev: 0.0011140545838448145",
            "extra": "mean: 11.66084961904564 msec\nrounds: 21"
          },
          {
            "name": "benchmarks/bench_destructured.py::test_bench_parse_defaults",
            "value": 616.277817288242,
            "unit": "iter/sec",
            "range": "stddev: 0.00006361550728802679",
            "extra": "mean: 1.6226448071751474 msec\nrounds: 223"
          },
          {
            "name": "benchmarks/bench_destructured.py::test_bench_parse_full",
            "value": 456.44162993519785,
            "unit": "iter/sec",
            "range": "stddev: 0.00037619818083008046",
            "extra": "mean: 2.190860636752113 msec\nrounds: 468"
          },
          {
            "name": "benchmarks/bench_docstring.py::test_bench_parse",
            "value": 602.3466393549548,
            "unit": "iter/sec",
            "range": "stddev: 0.0002022611501056714",
            "extra": "mean: 1.6601736187503047 msec\nrounds: 160"
          },
          {
            "name": "benchmarks/bench_docstring.py::test_bench_help",
            "value": 81.30309228035976,
            "unit": "iter/sec",
            "range": "stddev: 0.002139571115546494",
            "extra": "mean: 12.299655178571456 msec\nrounds: 84"
          },
          {
            "name": "benchmarks/bench_explicit_parsers.py::test_bench_parse",
            "value": 786.1029558714882,
            "unit": "iter/sec",
            "range": "stddev: 0.000047177348910877335",
            "extra": "mean: 1.272098002597359 msec\nrounds: 385"
          },
          {
            "name": "benchmarks/bench_explicit_parsers.py::test_bench_parse_argparse",
            "value": 891.8987033665651,
            "unit": "iter/sec",
            "range": "stddev: 0.000551676816916657",
            "extra": "mean: 1.1212035584594924 msec\nrounds: 727"
          },
          {
            "name": "benchmarks/bench_function_command.py::test_bench_invoke",
            "value": 866.0800319051621,
            "unit": "iter/sec",
            "range": "stddev: 0.00003133396882712553",
            "extra": "mean: 1.154627705479189 msec\nrounds: 438"
          },
          {
            "name": "benchmarks/bench_function_command.py::test_bench_invoke_argparse",
            "value": 997.8061267981916,
            "unit": "iter/sec",
            "range": "stddev: 0.000060647422033293936",
            "extra": "mean: 1.0021986968639371 msec\nrounds: 861"
          },
          {
            "name": "benchmarks/bench_many_options.py::test_bench_parse",
            "value": 580.5930713086246,
            "unit": "iter/sec",
            "range": "stddev: 0.00006512919505125738",
            "extra": "mean: 1.7223767375419334 msec\nrounds: 301"
          },
          {
            "name": "benchmarks/bench_many_options.py::test_bench_parse_argparse",
            "value": 667.8052655064209,
            "unit": "iter/sec",
            "range": "stddev: 0.00010824680963497848",
            "extra": "mean: 1.4974425205252968 msec\nrounds: 609"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_parse",
            "value": 1653.5510078756488,
            "unit": "iter/sec",
            "range": "stddev: 0.000029041981676897935",
            "extra": "mean: 604.7590883118392 usec\nrounds: 770"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_invoke",
            "value": 1421.3394913316154,
            "unit": "iter/sec",
            "range": "stddev: 0.00002252128100017518",
            "extra": "mean: 703.5616797385447 usec\nrounds: 1071"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_parse_argparse",
            "value": 2020.796083703937,
            "unit": "iter/sec",
            "range": "stddev: 0.0000488935879318154",
            "extra": "mean: 494.8544823815623 usec\nrounds: 1646"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_shallow",
            "value": 1032.621513148338,
            "unit": "iter/sec",
            "range": "stddev: 0.0000457826736577466",
            "extra": "mean: 968.4090320287063 usec\nrounds: 281"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_deep",
            "value": 837.6043157615568,
            "unit": "iter/sec",
            "range": "stddev: 0.00003451589577768106",
            "extra": "mean: 1.1938811455272786 msec\nrounds: 749"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_argparse_deep",
            "value": 632.8266294541871,
            "unit": "iter/sec",
            "range": "stddev: 0.00010536922482475934",
            "extra": "mean: 1.5802116305732896 msec\nrounds: 471"
          },
          {
            "name": "benchmarks/bench_value_from.py::test_bench_parse_explicit",
            "value": 1038.9096209076422,
            "unit": "iter/sec",
            "range": "stddev: 0.00007612525630232015",
            "extra": "mean: 962.5476363635472 usec\nrounds: 484"
          },
          {
            "name": "benchmarks/bench_value_from.py::test_bench_parse_value_from",
            "value": 1137.8072108289377,
            "unit": "iter/sec",
            "range": "stddev: 0.00003797130838044956",
            "extra": "mean: 878.8835142567433 usec\nrounds: 982"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-warm]",
            "value": 23287.17849190831,
            "unit": "iter/sec",
            "range": "stddev: 0.00000325713383506033",
            "extra": "mean: 42.94208507687928 usec\nrounds: 7934"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-cold]",
            "value": 439.6876967838178,
            "unit": "iter/sec",
            "range": "stddev: 0.0010747917991722536",
            "extra": "mean: 2.2743415549597974 msec\nrounds: 373"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-e2e]",
            "value": 31.820486097831836,
            "unit": "iter/sec",
            "range": "stddev: 0.005263807538135374",
            "extra": "mean: 31.42629552941171 msec\nrounds: 34"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-rich-e2e]",
            "value": 13.073297587881015,
            "unit": "iter/sec",
            "range": "stddev: 0.007273527504704473",
            "extra": "mean: 76.49179507142888 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-warm]",
            "value": 21412.79285523024,
            "unit": "iter/sec",
            "range": "stddev: 0.000004320761255488339",
            "extra": "mean: 46.70105421375439 usec\nrounds: 7784"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-cold]",
            "value": 445.21791237938316,
            "unit": "iter/sec",
            "range": "stddev: 0.00024937539413210383",
            "extra": "mean: 2.246091121212281 msec\nrounds: 231"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-e2e]",
            "value": 34.936777421128404,
            "unit": "iter/sec",
            "range": "stddev: 0.00039794406636461775",
            "extra": "mean: 28.623132235294232 msec\nrounds: 34"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-rich-e2e]",
            "value": 13.826998543826633,
            "unit": "iter/sec",
            "range": "stddev: 0.0010293738712692732",
            "extra": "mean: 72.32227564285613 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-warm]",
            "value": 15256.97268516612,
            "unit": "iter/sec",
            "range": "stddev: 0.0000058154541192004",
            "extra": "mean: 65.5438022100065 usec\nrounds: 6335"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-cold]",
            "value": 444.21169352461743,
            "unit": "iter/sec",
            "range": "stddev: 0.000230953249287168",
            "extra": "mean: 2.2511789189191656 msec\nrounds: 370"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-e2e]",
            "value": 34.7282525696752,
            "unit": "iter/sec",
            "range": "stddev: 0.00036883616531492195",
            "extra": "mean: 28.794999057142387 msec\nrounds: 35"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-rich-e2e]",
            "value": 13.739672717305881,
            "unit": "iter/sec",
            "range": "stddev: 0.0009923947392900148",
            "extra": "mean: 72.78193742857094 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-warm]",
            "value": 19582.99479367815,
            "unit": "iter/sec",
            "range": "stddev: 0.000004204782662925549",
            "extra": "mean: 51.06471254962614 usec\nrounds: 4032"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-cold]",
            "value": 438.0506435970821,
            "unit": "iter/sec",
            "range": "stddev: 0.0012664926038876475",
            "extra": "mean: 2.282841070129319 msec\nrounds: 385"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-e2e]",
            "value": 34.7056846880263,
            "unit": "iter/sec",
            "range": "stddev: 0.0004916904452410373",
            "extra": "mean: 28.81372342857154 msec\nrounds: 35"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-rich-e2e]",
            "value": 13.364176439772079,
            "unit": "iter/sec",
            "range": "stddev: 0.004359685863128944",
            "extra": "mean: 74.82690792857076 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-warm]",
            "value": 4255.194925037516,
            "unit": "iter/sec",
            "range": "stddev: 0.00002932644635691644",
            "extra": "mean: 235.00686046507806 usec\nrounds: 1118"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-rich-warm]",
            "value": 824.4529907082658,
            "unit": "iter/sec",
            "range": "stddev: 0.0000698974843701132",
            "extra": "mean: 1.212925432098835 msec\nrounds: 486"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-e2e]",
            "value": 33.25003186551104,
            "unit": "iter/sec",
            "range": "stddev: 0.00041499747652502",
            "extra": "mean: 30.07515914705817 msec\nrounds: 34"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-rich-e2e]",
            "value": 12.628411749881948,
            "unit": "iter/sec",
            "range": "stddev: 0.0021246511446155946",
            "extra": "mean: 79.1865216153843 msec\nrounds: 13"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-cold]",
            "value": 138.3793191762637,
            "unit": "iter/sec",
            "range": "stddev: 0.0001786002647236063",
            "extra": "mean: 7.226513368852668 msec\nrounds: 122"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-warm]",
            "value": 6174.741349510616,
            "unit": "iter/sec",
            "range": "stddev: 0.000009208787295665734",
            "extra": "mean: 161.9501033965181 usec\nrounds: 3327"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-e2e]",
            "value": 10.287535514045574,
            "unit": "iter/sec",
            "range": "stddev: 0.001157255035069576",
            "extra": "mean: 97.20501072727282 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-cold]",
            "value": 134.53076741289976,
            "unit": "iter/sec",
            "range": "stddev: 0.00009732045572138901",
            "extra": "mean: 7.433243853659256 msec\nrounds: 123"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-warm]",
            "value": 3168.7326542915407,
            "unit": "iter/sec",
            "range": "stddev: 0.00001513392747066167",
            "extra": "mean: 315.58358154502565 usec\nrounds: 2330"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-e2e]",
            "value": 10.353511384538479,
            "unit": "iter/sec",
            "range": "stddev: 0.0013344725272166056",
            "extra": "mean: 96.58558945454584 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-cold]",
            "value": 133.07655043466232,
            "unit": "iter/sec",
            "range": "stddev: 0.0001610894558157432",
            "extra": "mean: 7.514471909090988 msec\nrounds: 121"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-warm]",
            "value": 2625.7029467271846,
            "unit": "iter/sec",
            "range": "stddev: 0.000016545206802581253",
            "extra": "mean: 380.850393319036 usec\nrounds: 1856"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-e2e]",
            "value": 10.417812774052155,
            "unit": "iter/sec",
            "range": "stddev: 0.0015403655119149956",
            "extra": "mean: 95.98943863636319 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-cold]",
            "value": 127.29069568178669,
            "unit": "iter/sec",
            "range": "stddev: 0.0019357849234111846",
            "extra": "mean: 7.856033739495732 msec\nrounds: 119"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-warm]",
            "value": 2304.0309013780347,
            "unit": "iter/sec",
            "range": "stddev: 0.000018212020417407658",
            "extra": "mean: 434.0219566507995 usec\nrounds: 1684"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-e2e]",
            "value": 10.391527416625433,
            "unit": "iter/sec",
            "range": "stddev: 0.0007708376510019373",
            "extra": "mean: 96.23224381817992 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_help[cappa-warm]",
            "value": 105.22166333502058,
            "unit": "iter/sec",
            "range": "stddev: 0.00011141823121878856",
            "extra": "mean: 9.503746360823525 msec\nrounds: 97"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_help[cappa-e2e]",
            "value": 7.184893097659679,
            "unit": "iter/sec",
            "range": "stddev: 0.0015474278663333363",
            "extra": "mean: 139.18091562499768 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-warm]",
            "value": 5241.080876500233,
            "unit": "iter/sec",
            "range": "stddev: 0.00001670013010320752",
            "extra": "mean: 190.80033748072148 usec\nrounds: 1286"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-cold]",
            "value": 1348.5285349023793,
            "unit": "iter/sec",
            "range": "stddev: 0.000044160920180164274",
            "extra": "mean: 741.5490099899076 usec\nrounds: 1001"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-e2e]",
            "value": 20.32160947061382,
            "unit": "iter/sec",
            "range": "stddev: 0.0009517062309421536",
            "extra": "mean: 49.20870078947515 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-rich-e2e]",
            "value": 15.757784758327825,
            "unit": "iter/sec",
            "range": "stddev: 0.0008539059906483746",
            "extra": "mean: 63.4606967499991 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-warm]",
            "value": 4740.979634317887,
            "unit": "iter/sec",
            "range": "stddev: 0.000018026001322528824",
            "extra": "mean: 210.9268710545465 usec\nrounds: 1489"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-cold]",
            "value": 1299.9762041840042,
            "unit": "iter/sec",
            "range": "stddev: 0.00004100154609812944",
            "extra": "mean: 769.2448498530022 usec\nrounds: 1019"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-e2e]",
            "value": 20.46686370226806,
            "unit": "iter/sec",
            "range": "stddev: 0.0004507566263202954",
            "extra": "mean: 48.859464476190546 msec\nrounds: 21"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-rich-e2e]",
            "value": 15.68866533935313,
            "unit": "iter/sec",
            "range": "stddev: 0.0011417541029323565",
            "extra": "mean: 63.74028500000062 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-warm]",
            "value": 4389.479853626893,
            "unit": "iter/sec",
            "range": "stddev: 0.000009844943572414693",
            "extra": "mean: 227.81742560538936 usec\nrounds: 2023"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-cold]",
            "value": 1274.1690705050046,
            "unit": "iter/sec",
            "range": "stddev: 0.000035972329413477595",
            "extra": "mean: 784.8252034587998 usec\nrounds: 983"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-e2e]",
            "value": 20.287050069275423,
            "unit": "iter/sec",
            "range": "stddev: 0.0009076247269837658",
            "extra": "mean: 49.292528809523276 msec\nrounds: 21"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-rich-e2e]",
            "value": 15.738565399584953,
            "unit": "iter/sec",
            "range": "stddev: 0.0007390190695081134",
            "extra": "mean: 63.53819262500071 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-warm]",
            "value": 4624.259009019966,
            "unit": "iter/sec",
            "range": "stddev: 0.000013165067964746016",
            "extra": "mean: 216.25086268944378 usec\nrounds: 2112"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-cold]",
            "value": 1299.7381817260336,
            "unit": "iter/sec",
            "range": "stddev: 0.000020320804414898887",
            "extra": "mean: 769.385722493752 usec\nrounds: 818"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-e2e]",
            "value": 20.241545581834238,
            "unit": "iter/sec",
            "range": "stddev: 0.0006290538425942544",
            "extra": "mean: 49.403342049998855 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-rich-e2e]",
            "value": 15.575868827941516,
            "unit": "iter/sec",
            "range": "stddev: 0.0006962732083927463",
            "extra": "mean: 64.20187605882391 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-warm]",
            "value": 3021.239291477207,
            "unit": "iter/sec",
            "range": "stddev: 0.000024486166159932827",
            "extra": "mean: 330.9900022884514 usec\nrounds: 437"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-rich-warm]",
            "value": 142.7877948121465,
            "unit": "iter/sec",
            "range": "stddev: 0.00026855470355658447",
            "extra": "mean: 7.003399704544869 msec\nrounds: 44"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-e2e]",
            "value": 18.668366163979208,
            "unit": "iter/sec",
            "range": "stddev: 0.000662945972108228",
            "extra": "mean: 53.566551631578214 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-rich-e2e]",
            "value": 7.503242101671909,
            "unit": "iter/sec",
            "range": "stddev: 0.0006804548225927231",
            "extra": "mean: 133.27572087500351 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-warm]",
            "value": 76.66512164085856,
            "unit": "iter/sec",
            "range": "stddev: 0.000540000266741921",
            "extra": "mean: 13.043741125000075 msec\nrounds: 72"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-cold]",
            "value": 58.294972744129616,
            "unit": "iter/sec",
            "range": "stddev: 0.00025816781777324144",
            "extra": "mean: 17.154137877192873 msec\nrounds: 57"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-e2e]",
            "value": 8.829194967678363,
            "unit": "iter/sec",
            "range": "stddev: 0.005238428458484976",
            "extra": "mean: 113.26060911111016 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-warm]",
            "value": 67.4867296230193,
            "unit": "iter/sec",
            "range": "stddev: 0.00020577199701372607",
            "extra": "mean: 14.81772795312497 msec\nrounds: 64"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-cold]",
            "value": 52.108786001380196,
            "unit": "iter/sec",
            "range": "stddev: 0.00042773893874628236",
            "extra": "mean: 19.190621711538498 msec\nrounds: 52"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-e2e]",
            "value": 8.831861805809234,
            "unit": "iter/sec",
            "range": "stddev: 0.0011426683182725714",
            "extra": "mean: 113.22640933333459 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-warm]",
            "value": 57.86403408944613,
            "unit": "iter/sec",
            "range": "stddev: 0.0006679229215122474",
            "extra": "mean: 17.281892210525825 msec\nrounds: 57"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-cold]",
            "value": 46.92597622872735,
            "unit": "iter/sec",
            "range": "stddev: 0.00027814867476503555",
            "extra": "mean: 21.310158687499303 msec\nrounds: 48"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-e2e]",
            "value": 8.79491707188164,
            "unit": "iter/sec",
            "range": "stddev: 0.00039117352544546836",
            "extra": "mean: 113.70203855555555 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-warm]",
            "value": 65.04808904036906,
            "unit": "iter/sec",
            "range": "stddev: 0.00030675176398650575",
            "extra": "mean: 15.373241777777617 msec\nrounds: 63"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-cold]",
            "value": 50.56315191288409,
            "unit": "iter/sec",
            "range": "stddev: 0.0003578931666376573",
            "extra": "mean: 19.77724809804011 msec\nrounds: 51"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-e2e]",
            "value": 8.672899120546798,
            "unit": "iter/sec",
            "range": "stddev: 0.0034251848267352375",
            "extra": "mean: 115.30169855555211 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_help[cyclopts-warm]",
            "value": 76.0569446167342,
            "unit": "iter/sec",
            "range": "stddev: 0.0010292554427029674",
            "extra": "mean: 13.148043285714348 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_help[cyclopts-e2e]",
            "value": 4.505497849069044,
            "unit": "iter/sec",
            "range": "stddev: 0.0012295688137856171",
            "extra": "mean: 221.95105479999881 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-warm]",
            "value": 4340.696021982767,
            "unit": "iter/sec",
            "range": "stddev: 0.00002953857603365415",
            "extra": "mean: 230.3777999969725 usec\nrounds: 5"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-cold]",
            "value": 122.28861448787626,
            "unit": "iter/sec",
            "range": "stddev: 0.00007649232803253561",
            "extra": "mean: 8.177376153845788 msec\nrounds: 117"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-e2e]",
            "value": 5.2426059458771235,
            "unit": "iter/sec",
            "range": "stddev: 0.001287887890988504",
            "extra": "mean: 190.74483383333765 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-warm]",
            "value": 4739.905535961944,
            "unit": "iter/sec",
            "range": "stddev: 0.00001312358264007558",
            "extra": "mean: 210.97466867492204 usec\nrounds: 830"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-cold]",
            "value": 116.88046542219648,
            "unit": "iter/sec",
            "range": "stddev: 0.0020432422732633614",
            "extra": "mean: 8.555749640350871 msec\nrounds: 114"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-e2e]",
            "value": 5.202402305682518,
            "unit": "iter/sec",
            "range": "stddev: 0.0012123404124268693",
            "extra": "mean: 192.2188906666662 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-warm]",
            "value": 4311.915484128165,
            "unit": "iter/sec",
            "range": "stddev: 0.000011848930670328478",
            "extra": "mean: 231.9154917764331 usec\nrounds: 608"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-cold]",
            "value": 114.42687355647053,
            "unit": "iter/sec",
            "range": "stddev: 0.00012630664582617752",
            "extra": "mean: 8.73920582568825 msec\nrounds: 109"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-e2e]",
            "value": 5.228514755803667,
            "unit": "iter/sec",
            "range": "stddev: 0.0016915366829358604",
            "extra": "mean: 191.2589036666669 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-warm]",
            "value": 4332.729025475608,
            "unit": "iter/sec",
            "range": "stddev: 0.000059943113346953065",
            "extra": "mean: 230.8014173330927 usec\nrounds: 750"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-cold]",
            "value": 107.73728748243886,
            "unit": "iter/sec",
            "range": "stddev: 0.0029926066818721808",
            "extra": "mean: 9.281837545455186 msec\nrounds: 110"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-e2e]",
            "value": 5.1449180117955,
            "unit": "iter/sec",
            "range": "stddev: 0.002840642511556368",
            "extra": "mean: 194.36655700000452 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_help[typer-warm]",
            "value": 133.08866756312298,
            "unit": "iter/sec",
            "range": "stddev: 0.0001424734072963094",
            "extra": "mean: 7.513787750002887 msec\nrounds: 32"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_help[typer-e2e]",
            "value": 5.3415383873595115,
            "unit": "iter/sec",
            "range": "stddev: 0.0021811230938376222",
            "extra": "mean: 187.21198416666832 msec\nrounds: 6"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ddcardin@gmail.com",
            "name": "Dan Cardin",
            "username": "DanCardin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9905d15cafb2c3827093742f686bff939f0d15e4",
          "message": "Merge pull request #298 from DanCardin/dc/completion-fixes\n\nFix issues with completions, and add an `install` subcommand.",
          "timestamp": "2026-12-14T11:48:31-05:00",
          "tree_id": "450ec7bb12c4c877c9dc90e8fbe46d75cc8eb0df",
          "url": "https://github.com/DanCardin/cappa/commit/9905d15cafb2c3827093742f686bff939f0d15e4"
        },
        "date": 1797267010404,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_arg_propagation.py::test_bench_parse_no_sub",
            "value": 1446.6206290509174,
            "unit": "iter/sec",
            "range": "stddev: 0.000066916611701063",
            "extra": "mean: 691.2662379604449 usec\nrounds: 353"
          },
          {
            "name": "benchmarks/bench_arg_propagation.py::test_bench_parse_with_sub",
            "value": 1232.2544340382976,
            "unit": "iter/sec",
            "range": "stddev: 0.00007812148481485019",
            "extra": "mean: 811.5207155090834 usec\nrounds: 1051"
          },
          {
            "name": "benchmarks/bench_attr_docstring.py::test_bench_parse",
            "value": 957.1001779763329,
            "unit": "iter/sec",
            "range": "stddev: 0.00005519478549635406",
            "extra": "mean: 1.0448227082293238 msec\nrounds: 401"
          },
          {
            "name": "benchmarks/bench_attr_docstring.py::test_bench_help",
            "value": 133.11803220628076,
            "unit": "iter/sec",
            "range": "stddev: 0.00012872283879885975",
            "extra": "mean: 7.512130275862191 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/bench_destructured.py::test_bench_parse_defaults",
            "value": 944.6307655090101,
            "unit": "iter/sec",
            "range": "stddev: 0.000023561789758894912",
            "extra": "mean: 1.0586146847135076 msec\nrounds: 314"
          },
          {
            "name": "benchmarks/bench_destructured.py::test_bench_parse_full",
            "value": 779.5088297515993,
            "unit": "iter/sec",
            "range": "stddev: 0.000028879252576172155",
            "extra": "mean: 1.2828591054172704 msec\nrounds: 683"
          },
          {
            "name": "benchmarks/bench_docstring.py::test_bench_parse",
            "value": 955.7812812755542,
            "unit": "iter/sec",
            "range": "stddev: 0.00005793611825002058",
            "extra": "mean: 1.0462644745097256 msec\nrounds: 255"
          },
          {
            "name": "benchmarks/bench_docstring.py::test_bench_help",
            "value": 128.12092043451003,
            "unit": "iter/sec",
            "range": "stddev: 0.001688917203596598",
            "extra": "mean: 7.805126567999935 msec\nrounds: 125"
          },
          {
            "name": "benchmarks/bench_explicit_parsers.py::test_bench_parse",
            "value": 1242.806545215035,
            "unit": "iter/sec",
            "range": "stddev: 0.0000322009999954908",
            "extra": "mean: 804.6304582560565 usec\nrounds: 539"
          },
          {
            "name": "benchmarks/bench_explicit_parsers.py::test_bench_parse_argparse",
            "value": 1348.869533916427,
            "unit": "iter/sec",
            "range": "stddev: 0.00006955807441318606",
            "extra": "mean: 741.3615437636223 usec\nrounds: 914"
          },
          {
            "name": "benchmarks/bench_function_command.py::test_bench_invoke",
            "value": 1313.6701204390697,
            "unit": "iter/sec",
            "range": "stddev: 0.00003785323671546237",
            "extra": "mean: 761.2261133455397 usec\nrounds: 547"
          },
          {
            "name": "benchmarks/bench_function_command.py::test_bench_invoke_argparse",
            "value": 1432.1779489175403,
            "unit": "iter/sec",
            "range": "stddev: 0.00006994330609165252",
            "extra": "mean: 698.2372551929135 usec\nrounds: 1011"
          },
          {
            "name": "benchmarks/bench_many_options.py::test_bench_parse",
            "value": 881.2992638646058,
            "unit": "iter/sec",
            "range": "stddev: 0.00007892330971576477",
            "extra": "mean: 1.1346883414095648 msec\nrounds: 454"
          },
          {
            "name": "benchmarks/bench_many_options.py::test_bench_parse_argparse",
            "value": 946.2457682031574,
            "unit": "iter/sec",
            "range": "stddev: 0.0001170583856838409",
            "extra": "mean: 1.056807896640761 msec\nrounds: 774"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_parse",
            "value": 2628.779549029024,
            "unit": "iter/sec",
            "range": "stddev: 0.000033797765348936735",
            "extra": "mean: 380.40466358974976 usec\nrounds: 975"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_invoke",
            "value": 2301.2579423478287,
            "unit": "iter/sec",
            "range": "stddev: 0.000014141516106005993",
            "extra": "mean: 434.5449423977926 usec\nrounds: 1493"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_parse_argparse",
            "value": 3021.24898230669,
            "unit": "iter/sec",
            "range": "stddev: 0.0000364249290395081",
            "extra": "mean: 330.9889406190254 usec\nrounds: 1583"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_shallow",
            "value": 1541.8980428969028,
            "unit": "iter/sec",
            "range": "stddev: 0.000023680852692272053",
            "extra": "mean: 648.5513128489416 usec\nrounds: 358"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_deep",
            "value": 1260.339298153579,
            "unit": "iter/sec",
            "range": "stddev: 0.000020643542013732547",
            "extra": "mean: 793.4371335282642 usec\nrounds: 1026"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_argparse_deep",
            "value": 891.8623968472008,
            "unit": "iter/sec",
            "range": "stddev: 0.000724405871317447",
            "extra": "mean: 1.1212492011492732 msec\nrounds: 696"
          },
          {
            "name": "benchmarks/bench_value_from.py::test_bench_parse_explicit",
            "value": 1629.256520858539,
            "unit": "iter/sec",
            "range": "stddev: 0.0000345395179408235",
            "extra": "mean: 613.7768897638344 usec\nrounds: 635"
          },
          {
            "name": "benchmarks/bench_value_from.py::test_bench_parse_value_from",
            "value": 1769.8966302562574,
            "unit": "iter/sec",
            "range": "stddev: 0.000018136472739498383",
            "extra": "mean: 565.0047482463501 usec\nrounds: 1283"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-warm]",
            "value": 38215.04376608251,
            "unit": "iter/sec",
            "range": "stddev: 0.000003048399547583668",
            "extra": "mean: 26.16770521371332 usec\nrounds: 9149"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-cold]",
            "value": 780.9104819203524,
            "unit": "iter/sec",
            "range": "stddev: 0.00015481434578881872",
            "extra": "mean: 1.2805565082708075 msec\nrounds: 665"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-e2e]",
            "value": 44.06877121961845,
            "unit": "iter/sec",
            "range": "stddev: 0.0016674373847237",
            "extra": "mean: 22.691805837209774 msec\nrounds: 43"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-rich-e2e]",
            "value": 17.162760027422813,
            "unit": "iter/sec",
            "range": "stddev: 0.0009690168559636809",
            "extra": "mean: 58.265686777778804 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-warm]",
            "value": 31247.755082234515,
            "unit": "iter/sec",
            "range": "stddev: 0.000004224962782894829",
            "extra": "mean: 32.002298960943165 usec\nrounds: 7603"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-cold]",
            "value": 726.3960183404321,
            "unit": "iter/sec",
            "range": "stddev: 0.0011258047039293582",
            "extra": "mean: 1.3766595283446899 msec\nrounds: 441"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-e2e]",
            "value": 44.80967535756271,
            "unit": "iter/sec",
            "range": "stddev: 0.0005402099709660949",
            "extra": "mean: 22.316608902439324 msec\nrounds: 41"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-rich-e2e]",
            "value": 17.318717677643953,
            "unit": "iter/sec",
            "range": "stddev: 0.0018429120444109904",
            "extra": "mean: 57.74099552941269 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-warm]",
            "value": 22863.417890477012,
            "unit": "iter/sec",
            "range": "stddev: 0.0000043182368900325415",
            "extra": "mean: 43.73799249046296 usec\nrounds: 6525"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-cold]",
            "value": 756.2766496070049,
            "unit": "iter/sec",
            "range": "stddev: 0.0009023355845548722",
            "extra": "mean: 1.3222674540059445 msec\nrounds: 674"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-e2e]",
            "value": 46.87680199741321,
            "unit": "iter/sec",
            "range": "stddev: 0.0004012411423697971",
            "extra": "mean: 21.33251325581431 msec\nrounds: 43"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-rich-e2e]",
            "value": 18.20419623248532,
            "unit": "iter/sec",
            "range": "stddev: 0.0010464673767301715",
            "extra": "mean: 54.932389611110864 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-warm]",
            "value": 30810.19975164829,
            "unit": "iter/sec",
            "range": "stddev: 0.000003480157483281664",
            "extra": "mean: 32.45678405400477 usec\nrounds: 3700"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-cold]",
            "value": 765.886937032335,
            "unit": "iter/sec",
            "range": "stddev: 0.0009191557298507293",
            "extra": "mean: 1.3056757487923847 msec\nrounds: 621"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-e2e]",
            "value": 45.322430521664764,
            "unit": "iter/sec",
            "range": "stddev: 0.0015353678865328065",
            "extra": "mean: 22.064130023256055 msec\nrounds: 43"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-rich-e2e]",
            "value": 18.03810320217541,
            "unit": "iter/sec",
            "range": "stddev: 0.000887527313113033",
            "extra": "mean: 55.43820150000024 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-warm]",
            "value": 7241.53611174766,
            "unit": "iter/sec",
            "range": "stddev: 0.000019637204925703423",
            "extra": "mean: 138.0922479110115 usec\nrounds: 1077"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-rich-warm]",
            "value": 1278.7685276815075,
            "unit": "iter/sec",
            "range": "stddev: 0.00005610421883851787",
            "extra": "mean: 782.0023548851851 usec\nrounds: 696"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-e2e]",
            "value": 45.90425752850351,
            "unit": "iter/sec",
            "range": "stddev: 0.0004986615563579716",
            "extra": "mean: 21.784471720930597 msec\nrounds: 43"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-rich-e2e]",
            "value": 17.28011677553214,
            "unit": "iter/sec",
            "range": "stddev: 0.0015950925997895073",
            "extra": "mean: 57.8699792941188 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-cold]",
            "value": 218.24965652414622,
            "unit": "iter/sec",
            "range": "stddev: 0.00022010697905076312",
            "extra": "mean: 4.581908700000012 msec\nrounds: 180"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-warm]",
            "value": 9838.756810328881,
            "unit": "iter/sec",
            "range": "stddev: 0.000007741160413129675",
            "extra": "mean: 101.6388573554521 usec\nrounds: 4031"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-e2e]",
            "value": 13.275372986794213,
            "unit": "iter/sec",
            "range": "stddev: 0.0014463850100747229",
            "extra": "mean: 75.32745038461505 msec\nrounds: 13"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-cold]",
            "value": 211.25642420312383,
            "unit": "iter/sec",
            "range": "stddev: 0.00012458340743319582",
            "extra": "mean: 4.733583860335042 msec\nrounds: 179"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-warm]",
            "value": 5434.836938211566,
            "unit": "iter/sec",
            "range": "stddev: 0.000010041898969506377",
            "extra": "mean: 183.99816063829664 usec\nrounds: 2820"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-e2e]",
            "value": 13.09375277377122,
            "unit": "iter/sec",
            "range": "stddev: 0.0023460397699772606",
            "extra": "mean: 76.37229885714295 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-cold]",
            "value": 207.40036557141497,
            "unit": "iter/sec",
            "range": "stddev: 0.00032984225603201563",
            "extra": "mean: 4.821592272727534 msec\nrounds: 176"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-warm]",
            "value": 4669.677801561824,
            "unit": "iter/sec",
            "range": "stddev: 0.000010805327369860516",
            "extra": "mean: 214.14753704539086 usec\nrounds: 2227"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-e2e]",
            "value": 13.233400202618416,
            "unit": "iter/sec",
            "range": "stddev: 0.005062229175052754",
            "extra": "mean: 75.56636878571358 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-cold]",
            "value": 219.02309995595834,
            "unit": "iter/sec",
            "range": "stddev: 0.0001577289663800077",
            "extra": "mean: 4.565728456044509 msec\nrounds: 182"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-warm]",
            "value": 4098.303301430256,
            "unit": "iter/sec",
            "range": "stddev: 0.000014733247649332259",
            "extra": "mean: 244.00341469383503 usec\nrounds: 2450"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-e2e]",
            "value": 13.222191994822376,
            "unit": "iter/sec",
            "range": "stddev: 0.0013322998746319037",
            "extra": "mean: 75.63042499999894 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_help[cappa-warm]",
            "value": 155.29843983775544,
            "unit": "iter/sec",
            "range": "stddev: 0.00041304241444421806",
            "extra": "mean: 6.439214721311609 msec\nrounds: 122"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_help[cappa-e2e]",
            "value": 9.387048952023946,
            "unit": "iter/sec",
            "range": "stddev: 0.002267622219406733",
            "extra": "mean: 106.52975233333468 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-warm]",
            "value": 7646.344161620757,
            "unit": "iter/sec",
            "range": "stddev: 0.000010962899074855077",
            "extra": "mean: 130.7814530529888 usec\nrounds: 1523"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-cold]",
            "value": 2172.6916604774005,
            "unit": "iter/sec",
            "range": "stddev: 0.000021923092041462556",
            "extra": "mean: 460.25858992815955 usec\nrounds: 1251"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-e2e]",
            "value": 26.2032667985866,
            "unit": "iter/sec",
            "range": "stddev: 0.0008787079927346758",
            "extra": "mean: 38.163180479998005 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-rich-e2e]",
            "value": 19.706873169604428,
            "unit": "iter/sec",
            "range": "stddev: 0.0018859451770165134",
            "extra": "mean: 50.743717249999065 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-warm]",
            "value": 7127.849052680689,
            "unit": "iter/sec",
            "range": "stddev: 0.00000938091125950172",
            "extra": "mean: 140.29477793499476 usec\nrounds: 2121"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-cold]",
            "value": 2124.855015404884,
            "unit": "iter/sec",
            "range": "stddev: 0.00002328911065950487",
            "extra": "mean: 470.62034480006787 usec\nrounds: 1250"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-e2e]",
            "value": 24.51208866451532,
            "unit": "iter/sec",
            "range": "stddev: 0.005482769783856706",
            "extra": "mean: 40.796197079999956 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-rich-e2e]",
            "value": 20.669945317545913,
            "unit": "iter/sec",
            "range": "stddev: 0.0012583472149760068",
            "extra": "mean: 48.379421650000154 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-warm]",
            "value": 6538.226425585038,
            "unit": "iter/sec",
            "range": "stddev: 0.000008072172869280588",
            "extra": "mean: 152.9466761944575 usec\nrounds: 2344"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-cold]",
            "value": 1985.3186293685985,
            "unit": "iter/sec",
            "range": "stddev: 0.000030336769780153854",
            "extra": "mean: 503.6974847297108 usec\nrounds: 1277"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-e2e]",
            "value": 25.5887269809037,
            "unit": "iter/sec",
            "range": "stddev: 0.0007208338100494153",
            "extra": "mean: 39.07970884000122 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-rich-e2e]",
            "value": 20.012331218262645,
            "unit": "iter/sec",
            "range": "stddev: 0.0011257366429054392",
            "extra": "mean: 49.96919094999939 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-warm]",
            "value": 6664.811523822187,
            "unit": "iter/sec",
            "range": "stddev: 0.000007777828883042592",
            "extra": "mean: 150.04175233248193 usec\nrounds: 2358"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-cold]",
            "value": 2061.7349350857467,
            "unit": "iter/sec",
            "range": "stddev: 0.000025817116930736642",
            "extra": "mean: 485.0284015575505 usec\nrounds: 899"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-e2e]",
            "value": 25.82278207912187,
            "unit": "iter/sec",
            "range": "stddev: 0.0009884544253768953",
            "extra": "mean: 38.7254942916672 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-rich-e2e]",
            "value": 20.0238200961011,
            "unit": "iter/sec",
            "range": "stddev: 0.000807489259899147",
            "extra": "mean: 49.94052059999845 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-warm]",
            "value": 5039.534953710428,
            "unit": "iter/sec",
            "range": "stddev: 0.000010997089425138979",
            "extra": "mean: 198.43100785792464 usec\nrounds: 509"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-rich-warm]",
            "value": 192.57226000194066,
            "unit": "iter/sec",
            "range": "stddev: 0.002851078433674555",
            "extra": "mean: 5.1928559180326515 msec\nrounds: 61"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-e2e]",
            "value": 23.058335421131428,
            "unit": "iter/sec",
            "range": "stddev: 0.0009187520918893284",
            "extra": "mean: 43.368264956522694 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-rich-e2e]",
            "value": 9.399125973207855,
            "unit": "iter/sec",
            "range": "stddev: 0.0013421108185373081",
            "extra": "mean: 106.39287130000099 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-warm]",
            "value": 123.09071433537314,
            "unit": "iter/sec",
            "range": "stddev: 0.0002091973816484076",
            "extra": "mean: 8.124089663460712 msec\nrounds: 104"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-cold]",
            "value": 93.67613061276982,
            "unit": "iter/sec",
            "range": "stddev: 0.00029059708152064367",
            "extra": "mean: 10.675077989009946 msec\nrounds: 91"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-e2e]",
            "value": 11.4042315726271,
            "unit": "iter/sec",
            "range": "stddev: 0.0020928948975599882",
            "extra": "mean: 87.68674974999986 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-warm]",
            "value": 103.68165276496954,
            "unit": "iter/sec",
            "range": "stddev: 0.0001131728194303671",
            "extra": "mean: 9.644907978722593 msec\nrounds: 94"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-cold]",
            "value": 82.31389572051461,
            "unit": "iter/sec",
            "range": "stddev: 0.00021739926340014199",
            "extra": "mean: 12.148617086419538 msec\nrounds: 81"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-e2e]",
            "value": 11.305013040907454,
            "unit": "iter/sec",
            "range": "stddev: 0.0005651716187504952",
            "extra": "mean: 88.45633316666479 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-warm]",
            "value": 89.18287176828309,
            "unit": "iter/sec",
            "range": "stddev: 0.0001726537502670353",
            "extra": "mean: 11.212915441859982 msec\nrounds: 86"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-cold]",
            "value": 73.82828894992217,
            "unit": "iter/sec",
            "range": "stddev: 0.00039635711506419544",
            "extra": "mean: 13.54494346575337 msec\nrounds: 73"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-e2e]",
            "value": 11.46244275039974,
            "unit": "iter/sec",
            "range": "stddev: 0.0011444241058183695",
            "extra": "mean: 87.24143900000077 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-warm]",
            "value": 101.91605653533509,
            "unit": "iter/sec",
            "range": "stddev: 0.0005043899747444624",
            "extra": "mean: 9.811996597938347 msec\nrounds: 97"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-cold]",
            "value": 78.98528551522074,
            "unit": "iter/sec",
            "range": "stddev: 0.000840014058848627",
            "extra": "mean: 12.660585999999919 msec\nrounds: 81"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-e2e]",
            "value": 11.33876204031033,
            "unit": "iter/sec",
            "range": "stddev: 0.001088540110650356",
            "extra": "mean: 88.1930493333319 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_help[cyclopts-warm]",
            "value": 119.27007762071756,
            "unit": "iter/sec",
            "range": "stddev: 0.00022979036360908816",
            "extra": "mean: 8.384332600000732 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_help[cyclopts-e2e]",
            "value": 5.677085481656817,
            "unit": "iter/sec",
            "range": "stddev: 0.0013278102844016787",
            "extra": "mean: 176.14672233333314 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-warm]",
            "value": 6445.1511195664025,
            "unit": "iter/sec",
            "range": "stddev: 0.000034017422685987126",
            "extra": "mean: 155.15539999739758 usec\nrounds: 5"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-cold]",
            "value": 195.63589115368677,
            "unit": "iter/sec",
            "range": "stddev: 0.0001524831803745625",
            "extra": "mean: 5.1115365084744315 msec\nrounds: 177"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-e2e]",
            "value": 6.493923182894807,
            "unit": "iter/sec",
            "range": "stddev: 0.0027303388701913718",
            "extra": "mean: 153.99011842856882 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-warm]",
            "value": 7521.384012829809,
            "unit": "iter/sec",
            "range": "stddev: 0.000006896965643520399",
            "extra": "mean: 132.95425393707092 usec\nrounds: 1016"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-cold]",
            "value": 188.70025816210892,
            "unit": "iter/sec",
            "range": "stddev: 0.0018376838384237808",
            "extra": "mean: 5.299409813954353 msec\nrounds: 172"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-e2e]",
            "value": 6.582627019805042,
            "unit": "iter/sec",
            "range": "stddev: 0.0019205556698353382",
            "extra": "mean: 151.91503285714296 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-warm]",
            "value": 6774.089192850735,
            "unit": "iter/sec",
            "range": "stddev: 0.00000780102910947251",
            "extra": "mean: 147.6213217055636 usec\nrounds: 774"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-cold]",
            "value": 180.76984480099392,
            "unit": "iter/sec",
            "range": "stddev: 0.001958435401980433",
            "extra": "mean: 5.531896103030242 msec\nrounds: 165"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-e2e]",
            "value": 6.5373571141177695,
            "unit": "iter/sec",
            "range": "stddev: 0.005083271787441336",
            "extra": "mean: 152.96701442857494 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-warm]",
            "value": 7263.009220900805,
            "unit": "iter/sec",
            "range": "stddev: 0.0000070487297427080125",
            "extra": "mean: 137.68397775432996 usec\nrounds: 944"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-cold]",
            "value": 196.75054158366723,
            "unit": "iter/sec",
            "range": "stddev: 0.00011285643478966206",
            "extra": "mean: 5.082578131429208 msec\nrounds: 175"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-e2e]",
            "value": 6.828403683539512,
            "unit": "iter/sec",
            "range": "stddev: 0.0015464911064303236",
            "extra": "mean: 146.44711214285573 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_help[typer-warm]",
            "value": 202.593471167442,
            "unit": "iter/sec",
            "range": "stddev: 0.00013995544768078276",
            "extra": "mean: 4.935993219512525 msec\nrounds: 41"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_help[typer-e2e]",
            "value": 6.525255870477268,
            "unit": "iter/sec",
            "range": "stddev: 0.0054956155593208315",
            "extra": "mean: 153.25069542856997 msec\nrounds: 7"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ddcardin@gmail.com",
            "name": "Dan Cardin",
            "username": "DanCardin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5c3ba9d919c83cc4e7f54efb7a62a082f4d0007c",
          "message": "Merge pull request #299 from DanCardin/dc/remove-39-compat-stuff\n\nchore: Remove code paths relating to support for unsupported python versions.",
          "timestamp": "2026-12-16T10:06:30-05:00",
          "tree_id": "a46da8a9f2f7d1cd2674315fabad3629c0f9646c",
          "url": "https://github.com/DanCardin/cappa/commit/5c3ba9d919c83cc4e7f54efb7a62a082f4d0007c"
        },
        "date": 1797433703266,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_arg_propagation.py::test_bench_parse_no_sub",
            "value": 916.7033923770923,
            "unit": "iter/sec",
            "range": "stddev: 0.00006874530539026415",
            "extra": "mean: 1.090865386029512 msec\nrounds: 272"
          },
          {
            "name": "benchmarks/bench_arg_propagation.py::test_bench_parse_with_sub",
            "value": 813.226396306619,
            "unit": "iter/sec",
            "range": "stddev: 0.0000864369792867734",
            "extra": "mean: 1.2296698736558962 msec\nrounds: 744"
          },
          {
            "name": "benchmarks/bench_attr_docstring.py::test_bench_parse",
            "value": 624.5593431114687,
            "unit": "iter/sec",
            "range": "stddev: 0.00007383430528659895",
            "extra": "mean: 1.6011288775509107 msec\nrounds: 294"
          },
          {
            "name": "benchmarks/bench_attr_docstring.py::test_bench_help",
            "value": 85.84791728312989,
            "unit": "iter/sec",
            "range": "stddev: 0.00013001113089614226",
            "extra": "mean: 11.648506238094976 msec\nrounds: 21"
          },
          {
            "name": "benchmarks/bench_destructured.py::test_bench_parse_defaults",
            "value": 599.1586134319468,
            "unit": "iter/sec",
            "range": "stddev: 0.000060993251697758945",
            "extra": "mean: 1.6690071336403833 msec\nrounds: 217"
          },
          {
            "name": "benchmarks/bench_destructured.py::test_bench_parse_full",
            "value": 465.51224557524085,
            "unit": "iter/sec",
            "range": "stddev: 0.00026676768358054227",
            "extra": "mean: 2.148171201735594 msec\nrounds: 461"
          },
          {
            "name": "benchmarks/bench_docstring.py::test_bench_parse",
            "value": 595.071600979529,
            "unit": "iter/sec",
            "range": "stddev: 0.0001773304354727079",
            "extra": "mean: 1.680470044871795 msec\nrounds: 156"
          },
          {
            "name": "benchmarks/bench_docstring.py::test_bench_help",
            "value": 80.53803521869064,
            "unit": "iter/sec",
            "range": "stddev: 0.0010601361598057515",
            "extra": "mean: 12.416493614285836 msec\nrounds: 70"
          },
          {
            "name": "benchmarks/bench_explicit_parsers.py::test_bench_parse",
            "value": 747.6193183257235,
            "unit": "iter/sec",
            "range": "stddev: 0.00009046432382447259",
            "extra": "mean: 1.3375791335080496 msec\nrounds: 382"
          },
          {
            "name": "benchmarks/bench_explicit_parsers.py::test_bench_parse_argparse",
            "value": 891.6418999243435,
            "unit": "iter/sec",
            "range": "stddev: 0.00007978064287637652",
            "extra": "mean: 1.1215264783820171 msec\nrounds: 717"
          },
          {
            "name": "benchmarks/bench_function_command.py::test_bench_invoke",
            "value": 834.9345130318845,
            "unit": "iter/sec",
            "range": "stddev: 0.00004601557168644973",
            "extra": "mean: 1.1976987229438099 msec\nrounds: 462"
          },
          {
            "name": "benchmarks/bench_function_command.py::test_bench_invoke_argparse",
            "value": 955.2455546941551,
            "unit": "iter/sec",
            "range": "stddev: 0.0005195671067116678",
            "extra": "mean: 1.0468512468714646 msec\nrounds: 879"
          },
          {
            "name": "benchmarks/bench_many_options.py::test_bench_parse",
            "value": 562.8228177969628,
            "unit": "iter/sec",
            "range": "stddev: 0.00009504127684495678",
            "extra": "mean: 1.7767580993149215 msec\nrounds: 292"
          },
          {
            "name": "benchmarks/bench_many_options.py::test_bench_parse_argparse",
            "value": 659.6098505054723,
            "unit": "iter/sec",
            "range": "stddev: 0.00010975499508742927",
            "extra": "mean: 1.5160477049178083 msec\nrounds: 610"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_parse",
            "value": 1525.0857050194652,
            "unit": "iter/sec",
            "range": "stddev: 0.00009271669948801167",
            "extra": "mean: 655.7008545216393 usec\nrounds: 763"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_invoke",
            "value": 1361.9886072968636,
            "unit": "iter/sec",
            "range": "stddev: 0.000022818314629154663",
            "extra": "mean: 734.2205321266954 usec\nrounds: 1105"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_parse_argparse",
            "value": 2002.7559245881891,
            "unit": "iter/sec",
            "range": "stddev: 0.00004785570171058977",
            "extra": "mean: 499.3119669365712 usec\nrounds: 1482"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_shallow",
            "value": 985.651616774575,
            "unit": "iter/sec",
            "range": "stddev: 0.000026639563972118765",
            "extra": "mean: 1.0145572563177834 msec\nrounds: 277"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_deep",
            "value": 801.9579976191817,
            "unit": "iter/sec",
            "range": "stddev: 0.00004391112879343732",
            "extra": "mean: 1.2469480982405023 msec\nrounds: 682"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_argparse_deep",
            "value": 619.4461056058353,
            "unit": "iter/sec",
            "range": "stddev: 0.00010244313462184555",
            "extra": "mean: 1.6143454466018032 msec\nrounds: 515"
          },
          {
            "name": "benchmarks/bench_value_from.py::test_bench_parse_explicit",
            "value": 1002.2963770554509,
            "unit": "iter/sec",
            "range": "stddev: 0.000024054733621332716",
            "extra": "mean: 997.70888421028 usec\nrounds: 475"
          },
          {
            "name": "benchmarks/bench_value_from.py::test_bench_parse_value_from",
            "value": 1078.207026371219,
            "unit": "iter/sec",
            "range": "stddev: 0.00006012671713219952",
            "extra": "mean: 927.4656680411089 usec\nrounds: 970"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-warm]",
            "value": 22594.984176523616,
            "unit": "iter/sec",
            "range": "stddev: 0.0000036875130102356033",
            "extra": "mean: 44.25761010441462 usec\nrounds: 6512"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-cold]",
            "value": 435.5129870645392,
            "unit": "iter/sec",
            "range": "stddev: 0.0011025657527514345",
            "extra": "mean: 2.2961427780609647 msec\nrounds: 392"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-e2e]",
            "value": 34.93425218123287,
            "unit": "iter/sec",
            "range": "stddev: 0.00032947067660223285",
            "extra": "mean: 28.625201272727196 msec\nrounds: 33"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-rich-e2e]",
            "value": 13.779574906000036,
            "unit": "iter/sec",
            "range": "stddev: 0.0009971198202921928",
            "extra": "mean: 72.57117921428551 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-warm]",
            "value": 21342.61781849425,
            "unit": "iter/sec",
            "range": "stddev: 0.0000048331030211094445",
            "extra": "mean: 46.854608394545636 usec\nrounds: 7219"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-cold]",
            "value": 443.28334044265245,
            "unit": "iter/sec",
            "range": "stddev: 0.00023606240392253842",
            "extra": "mean: 2.2558934856460504 msec\nrounds: 418"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-e2e]",
            "value": 34.81913281543092,
            "unit": "iter/sec",
            "range": "stddev: 0.00044568344390354613",
            "extra": "mean: 28.719842199999487 msec\nrounds: 35"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-rich-e2e]",
            "value": 13.650834531483502,
            "unit": "iter/sec",
            "range": "stddev: 0.0010604453999174357",
            "extra": "mean: 73.25559457142765 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-warm]",
            "value": 15038.758359170746,
            "unit": "iter/sec",
            "range": "stddev: 0.000005194594511835741",
            "extra": "mean: 66.49485124482983 usec\nrounds: 4820"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-cold]",
            "value": 415.50203904644314,
            "unit": "iter/sec",
            "range": "stddev: 0.0012544498253739382",
            "extra": "mean: 2.406727057934423 msec\nrounds: 397"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-e2e]",
            "value": 33.445232127520285,
            "unit": "iter/sec",
            "range": "stddev: 0.001246132670525893",
            "extra": "mean: 29.899628030303123 msec\nrounds: 33"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-rich-e2e]",
            "value": 13.75108267307751,
            "unit": "iter/sec",
            "range": "stddev: 0.000767856405016999",
            "extra": "mean: 72.7215466428578 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-warm]",
            "value": 19800.74442407809,
            "unit": "iter/sec",
            "range": "stddev: 0.000004171358766093124",
            "extra": "mean: 50.50315172918351 usec\nrounds: 4106"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-cold]",
            "value": 442.7364147274326,
            "unit": "iter/sec",
            "range": "stddev: 0.00023029051908785312",
            "extra": "mean: 2.258680259259096 msec\nrounds: 378"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-e2e]",
            "value": 34.859494833119065,
            "unit": "iter/sec",
            "range": "stddev: 0.0003673458740952385",
            "extra": "mean: 28.686588970587348 msec\nrounds: 34"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-rich-e2e]",
            "value": 13.815119358595302,
            "unit": "iter/sec",
            "range": "stddev: 0.0007417149550230966",
            "extra": "mean: 72.38446328571412 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-warm]",
            "value": 4084.1085269850846,
            "unit": "iter/sec",
            "range": "stddev: 0.00004314074377317253",
            "extra": "mean: 244.8514757609065 usec\nrounds: 887"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-rich-warm]",
            "value": 804.1680773300911,
            "unit": "iter/sec",
            "range": "stddev: 0.00006765504609630775",
            "extra": "mean: 1.2435211346862813 msec\nrounds: 542"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-e2e]",
            "value": 33.43205345943341,
            "unit": "iter/sec",
            "range": "stddev: 0.0005384141000365885",
            "extra": "mean: 29.911414242424684 msec\nrounds: 33"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-rich-e2e]",
            "value": 12.040372597437278,
            "unit": "iter/sec",
            "range": "stddev: 0.0065916278157909566",
            "extra": "mean: 83.0539081666662 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-cold]",
            "value": 134.7501345375128,
            "unit": "iter/sec",
            "range": "stddev: 0.00011245529159221943",
            "extra": "mean: 7.421142868852663 msec\nrounds: 122"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-warm]",
            "value": 5963.547532466213,
            "unit": "iter/sec",
            "range": "stddev: 0.000009302749685109835",
            "extra": "mean: 167.68542458258096 usec\nrounds: 3474"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-e2e]",
            "value": 9.858367010008065,
            "unit": "iter/sec",
            "range": "stddev: 0.0009975659237380248",
            "extra": "mean: 101.43667799999889 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-cold]",
            "value": 129.4156215071084,
            "unit": "iter/sec",
            "range": "stddev: 0.0017520526805141164",
            "extra": "mean: 7.727042441665925 msec\nrounds: 120"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-warm]",
            "value": 3085.769567632283,
            "unit": "iter/sec",
            "range": "stddev: 0.000014528596298568933",
            "extra": "mean: 324.0682682496289 usec\nrounds: 2274"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-e2e]",
            "value": 9.75656625690003,
            "unit": "iter/sec",
            "range": "stddev: 0.0014003456209523981",
            "extra": "mean: 102.49507599999959 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-cold]",
            "value": 131.2858784843719,
            "unit": "iter/sec",
            "range": "stddev: 0.000129086472128775",
            "extra": "mean: 7.616965446280186 msec\nrounds: 121"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-warm]",
            "value": 2561.424487739849,
            "unit": "iter/sec",
            "range": "stddev: 0.000019996948866243515",
            "extra": "mean: 390.4077613009706 usec\nrounds: 1814"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-e2e]",
            "value": 9.807072879201888,
            "unit": "iter/sec",
            "range": "stddev: 0.001019764831551612",
            "extra": "mean: 101.96722429999738 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-cold]",
            "value": 131.10073172051796,
            "unit": "iter/sec",
            "range": "stddev: 0.00009054671466399467",
            "extra": "mean: 7.627722491525155 msec\nrounds: 118"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-warm]",
            "value": 2261.950383676529,
            "unit": "iter/sec",
            "range": "stddev: 0.000021173770214102026",
            "extra": "mean: 442.09634624019475 usec\nrounds: 1782"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-e2e]",
            "value": 9.54476981104401,
            "unit": "iter/sec",
            "range": "stddev: 0.0022527295092448466",
            "extra": "mean: 104.76942029999776 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_help[cappa-warm]",
            "value": 101.3881861332188,
            "unit": "iter/sec",
            "range": "stddev: 0.0002056043929265028",
            "extra": "mean: 9.86308206250038 msec\nrounds: 96"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_help[cappa-e2e]",
            "value": 6.748214949649004,
            "unit": "iter/sec",
            "range": "stddev: 0.002112951668671271",
            "extra": "mean: 148.1873365714311 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-warm]",
            "value": 5076.443551037587,
            "unit": "iter/sec",
            "range": "stddev: 0.000012991614470174798",
            "extra": "mean: 196.98830292234956 usec\nrounds: 1403"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-cold]",
            "value": 1291.8611308567456,
            "unit": "iter/sec",
            "range": "stddev: 0.00004011775225732936",
            "extra": "mean: 774.0770088320661 usec\nrounds: 1019"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-e2e]",
            "value": 19.98822345843129,
            "unit": "iter/sec",
            "range": "stddev: 0.0008453386304023173",
            "extra": "mean: 50.02945870000204 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-rich-e2e]",
            "value": 15.642178074985617,
            "unit": "iter/sec",
            "range": "stddev: 0.001117137856237557",
            "extra": "mean: 63.92971587500096 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-warm]",
            "value": 4592.549249775129,
            "unit": "iter/sec",
            "range": "stddev: 0.000010839298096954726",
            "extra": "mean: 217.74399045344248 usec\nrounds: 2095"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-cold]",
            "value": 1246.746788836646,
            "unit": "iter/sec",
            "range": "stddev: 0.00006020564902343363",
            "extra": "mean: 802.0874879758959 usec\nrounds: 998"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-e2e]",
            "value": 20.395571507227483,
            "unit": "iter/sec",
            "range": "stddev: 0.0005708071746801777",
            "extra": "mean: 49.030251476191026 msec\nrounds: 21"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-rich-e2e]",
            "value": 15.710558474062344,
            "unit": "iter/sec",
            "range": "stddev: 0.0008772327940581967",
            "extra": "mean: 63.651461000000076 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-warm]",
            "value": 4205.964249154442,
            "unit": "iter/sec",
            "range": "stddev: 0.000012555126583767188",
            "extra": "mean: 237.7576081872398 usec\nrounds: 2052"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-cold]",
            "value": 1224.843157805437,
            "unit": "iter/sec",
            "range": "stddev: 0.00002068276320417466",
            "extra": "mean: 816.4310619097628 usec\nrounds: 953"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-e2e]",
            "value": 20.340015890258435,
            "unit": "iter/sec",
            "range": "stddev: 0.0007242342149657256",
            "extra": "mean: 49.16417004762203 msec\nrounds: 21"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-rich-e2e]",
            "value": 15.667659425710823,
            "unit": "iter/sec",
            "range": "stddev: 0.0008464665776244293",
            "extra": "mean: 63.82574274999797 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-warm]",
            "value": 4380.398195143332,
            "unit": "iter/sec",
            "range": "stddev: 0.00001571887098983031",
            "extra": "mean: 228.28974797513334 usec\nrounds: 2099"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-cold]",
            "value": 1241.1981653904418,
            "unit": "iter/sec",
            "range": "stddev: 0.00002317658186607238",
            "extra": "mean: 805.6731212500878 usec\nrounds: 800"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-e2e]",
            "value": 20.086319657901544,
            "unit": "iter/sec",
            "range": "stddev: 0.000992935045169825",
            "extra": "mean: 49.78512823809516 msec\nrounds: 21"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-rich-e2e]",
            "value": 15.327727570150886,
            "unit": "iter/sec",
            "range": "stddev: 0.0009278398899957162",
            "extra": "mean: 65.24124306250023 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-warm]",
            "value": 2948.1744306731835,
            "unit": "iter/sec",
            "range": "stddev: 0.000016784389979292132",
            "extra": "mean: 339.1929560191121 usec\nrounds: 432"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-rich-warm]",
            "value": 139.44927544122277,
            "unit": "iter/sec",
            "range": "stddev: 0.00017650536053362165",
            "extra": "mean: 7.171066302323639 msec\nrounds: 43"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-e2e]",
            "value": 18.15791064261711,
            "unit": "iter/sec",
            "range": "stddev: 0.0011841522222650483",
            "extra": "mean: 55.07241552632012 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-rich-e2e]",
            "value": 7.212412939362615,
            "unit": "iter/sec",
            "range": "stddev: 0.003598047280801447",
            "extra": "mean: 138.64985385714388 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-warm]",
            "value": 75.29558241448458,
            "unit": "iter/sec",
            "range": "stddev: 0.00010135316069494028",
            "extra": "mean: 13.280991632354123 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-cold]",
            "value": 57.31934940470794,
            "unit": "iter/sec",
            "range": "stddev: 0.00028655178916820254",
            "extra": "mean: 17.44611567272717 msec\nrounds: 55"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-e2e]",
            "value": 8.98946213896561,
            "unit": "iter/sec",
            "range": "stddev: 0.0011339355121042346",
            "extra": "mean: 111.24136066666462 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-warm]",
            "value": 66.35612835703803,
            "unit": "iter/sec",
            "range": "stddev: 0.00021856729172922825",
            "extra": "mean: 15.07019810769197 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-cold]",
            "value": 51.15422323068054,
            "unit": "iter/sec",
            "range": "stddev: 0.0002990727209210844",
            "extra": "mean: 19.54872807843233 msec\nrounds: 51"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-e2e]",
            "value": 8.711717802022356,
            "unit": "iter/sec",
            "range": "stddev: 0.001949979281229811",
            "extra": "mean: 114.78792388888654 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-warm]",
            "value": 56.83202724404934,
            "unit": "iter/sec",
            "range": "stddev: 0.0006680542341442743",
            "extra": "mean: 17.59571228571133 msec\nrounds: 56"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-cold]",
            "value": 45.61446543510457,
            "unit": "iter/sec",
            "range": "stddev: 0.0003227184306982454",
            "extra": "mean: 21.922870090907765 msec\nrounds: 44"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-e2e]",
            "value": 8.531093253780494,
            "unit": "iter/sec",
            "range": "stddev: 0.0009053083648789562",
            "extra": "mean: 117.2182708888872 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-warm]",
            "value": 63.61812536457997,
            "unit": "iter/sec",
            "range": "stddev: 0.0002553649314667873",
            "extra": "mean: 15.71879074193469 msec\nrounds: 62"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-cold]",
            "value": 49.7833296220758,
            "unit": "iter/sec",
            "range": "stddev: 0.00041307680614823526",
            "extra": "mean: 20.08704535416535 msec\nrounds: 48"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-e2e]",
            "value": 8.711039126181134,
            "unit": "iter/sec",
            "range": "stddev: 0.0016135652232908855",
            "extra": "mean: 114.79686699999864 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_help[cyclopts-warm]",
            "value": 78.73624004238194,
            "unit": "iter/sec",
            "range": "stddev: 0.0007871612369593442",
            "extra": "mean: 12.700631875000923 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_help[cyclopts-e2e]",
            "value": 4.344555313045388,
            "unit": "iter/sec",
            "range": "stddev: 0.002535599341370348",
            "extra": "mean: 230.1731541999942 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-warm]",
            "value": 4200.074761281667,
            "unit": "iter/sec",
            "range": "stddev: 0.000040447766364351916",
            "extra": "mean: 238.0910000027825 usec\nrounds: 5"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-cold]",
            "value": 120.01594497554743,
            "unit": "iter/sec",
            "range": "stddev: 0.000090164767013702",
            "extra": "mean: 8.332226190476144 msec\nrounds: 105"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-e2e]",
            "value": 5.096436041992127,
            "unit": "iter/sec",
            "range": "stddev: 0.0032391384329307302",
            "extra": "mean: 196.21554979999587 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-warm]",
            "value": 4749.535669041977,
            "unit": "iter/sec",
            "range": "stddev: 0.000010704110828724095",
            "extra": "mean: 210.54689756687495 usec\nrounds: 781"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-cold]",
            "value": 115.47085033619926,
            "unit": "iter/sec",
            "range": "stddev: 0.002151430755705281",
            "extra": "mean: 8.660194300885887 msec\nrounds: 113"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-e2e]",
            "value": 5.0453535279595805,
            "unit": "iter/sec",
            "range": "stddev: 0.0032285052472510235",
            "extra": "mean: 198.20216649999858 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-warm]",
            "value": 4216.921070086792,
            "unit": "iter/sec",
            "range": "stddev: 0.000019946670728366567",
            "extra": "mean: 237.1398428805352 usec\nrounds: 611"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-cold]",
            "value": 106.78122932552591,
            "unit": "iter/sec",
            "range": "stddev: 0.00020087972507874685",
            "extra": "mean: 9.36494181904826 msec\nrounds: 105"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-e2e]",
            "value": 5.071746729708552,
            "unit": "iter/sec",
            "range": "stddev: 0.0008221967872793144",
            "extra": "mean: 197.17072899999977 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-warm]",
            "value": 4391.046924710634,
            "unit": "iter/sec",
            "range": "stddev: 0.00002287238924610581",
            "extra": "mean: 227.7361224204861 usec\nrounds: 727"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-cold]",
            "value": 112.54202448147267,
            "unit": "iter/sec",
            "range": "stddev: 0.0021694098793211686",
            "extra": "mean: 8.885569675926932 msec\nrounds: 108"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-e2e]",
            "value": 5.059089844761885,
            "unit": "iter/sec",
            "range": "stddev: 0.0017456508689156181",
            "extra": "mean: 197.66401283333343 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_help[typer-warm]",
            "value": 129.62563756265723,
            "unit": "iter/sec",
            "range": "stddev: 0.00008253147098112422",
            "extra": "mean: 7.714523290322327 msec\nrounds: 31"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_help[typer-e2e]",
            "value": 5.3602518414984335,
            "unit": "iter/sec",
            "range": "stddev: 0.0024235414480732855",
            "extra": "mean: 186.55839866666687 msec\nrounds: 6"
          }
        ]
      }
    ]
  }
}