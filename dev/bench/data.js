window.BENCHMARK_DATA = {
  "lastUpdate": 1798850198051,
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
          "id": "b3eac1160a8ec9eba8ec2e238ec9c7cfcef4a060",
          "message": "Merge pull request #301 from DanCardin/dc/docs\n\nfix: readthedocs.",
          "timestamp": "2026-12-28T08:01:19-05:00",
          "tree_id": "a2f683a4192d15ebdeb4a79df133ede44f25b33d",
          "url": "https://github.com/DanCardin/cappa/commit/b3eac1160a8ec9eba8ec2e238ec9c7cfcef4a060"
        },
        "date": 1798462993923,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_arg_propagation.py::test_bench_parse_no_sub",
            "value": 1396.9362503559298,
            "unit": "iter/sec",
            "range": "stddev: 0.00008474404379723727",
            "extra": "mean: 715.8522801203039 usec\nrounds: 332"
          },
          {
            "name": "benchmarks/bench_arg_propagation.py::test_bench_parse_with_sub",
            "value": 1247.2160030590035,
            "unit": "iter/sec",
            "range": "stddev: 0.00008358884412634902",
            "extra": "mean: 801.7857352273661 usec\nrounds: 880"
          },
          {
            "name": "benchmarks/bench_attr_docstring.py::test_bench_parse",
            "value": 928.7609587008441,
            "unit": "iter/sec",
            "range": "stddev: 0.00006567952991338705",
            "extra": "mean: 1.076703311688301 msec\nrounds: 385"
          },
          {
            "name": "benchmarks/bench_attr_docstring.py::test_bench_help",
            "value": 124.45584048409641,
            "unit": "iter/sec",
            "range": "stddev: 0.000285837449649933",
            "extra": "mean: 8.03497847999978 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/bench_destructured.py::test_bench_parse_defaults",
            "value": 920.7732999142545,
            "unit": "iter/sec",
            "range": "stddev: 0.0000482417856008057",
            "extra": "mean: 1.0860436549290944 msec\nrounds: 284"
          },
          {
            "name": "benchmarks/bench_destructured.py::test_bench_parse_full",
            "value": 765.103995363769,
            "unit": "iter/sec",
            "range": "stddev: 0.000047671010305089774",
            "extra": "mean: 1.3070118651315494 msec\nrounds: 608"
          },
          {
            "name": "benchmarks/bench_docstring.py::test_bench_parse",
            "value": 939.5743992299487,
            "unit": "iter/sec",
            "range": "stddev: 0.00005876698647187186",
            "extra": "mean: 1.0643116721992154 msec\nrounds: 241"
          },
          {
            "name": "benchmarks/bench_docstring.py::test_bench_help",
            "value": 118.33505268482179,
            "unit": "iter/sec",
            "range": "stddev: 0.001957365018260993",
            "extra": "mean: 8.450581440677931 msec\nrounds: 118"
          },
          {
            "name": "benchmarks/bench_explicit_parsers.py::test_bench_parse",
            "value": 1175.1044403447231,
            "unit": "iter/sec",
            "range": "stddev: 0.00003110463458967515",
            "extra": "mean: 850.9881893618278 usec\nrounds: 470"
          },
          {
            "name": "benchmarks/bench_explicit_parsers.py::test_bench_parse_argparse",
            "value": 1344.2650923718695,
            "unit": "iter/sec",
            "range": "stddev: 0.000056450702580285505",
            "extra": "mean: 743.9008910330061 usec\nrounds: 881"
          },
          {
            "name": "benchmarks/bench_function_command.py::test_bench_invoke",
            "value": 1281.076088024709,
            "unit": "iter/sec",
            "range": "stddev: 0.00002588607226251212",
            "extra": "mean: 780.5937596898713 usec\nrounds: 516"
          },
          {
            "name": "benchmarks/bench_function_command.py::test_bench_invoke_argparse",
            "value": 1412.1541995017053,
            "unit": "iter/sec",
            "range": "stddev: 0.000052641509449895775",
            "extra": "mean: 708.1379642200982 usec\nrounds: 1090"
          },
          {
            "name": "benchmarks/bench_many_options.py::test_bench_parse",
            "value": 846.7248116797906,
            "unit": "iter/sec",
            "range": "stddev: 0.00005693607722698433",
            "extra": "mean: 1.181021255319224 msec\nrounds: 423"
          },
          {
            "name": "benchmarks/bench_many_options.py::test_bench_parse_argparse",
            "value": 944.3142785090769,
            "unit": "iter/sec",
            "range": "stddev: 0.00008529310151735046",
            "extra": "mean: 1.0589694795029914 msec\nrounds: 805"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_parse",
            "value": 2520.6888925231096,
            "unit": "iter/sec",
            "range": "stddev: 0.00004056659329768996",
            "extra": "mean: 396.7169462944075 usec\nrounds: 931"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_invoke",
            "value": 2207.5276529442735,
            "unit": "iter/sec",
            "range": "stddev: 0.00002198082374039648",
            "extra": "mean: 452.99545791250114 usec\nrounds: 1485"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_parse_argparse",
            "value": 3055.4005032076575,
            "unit": "iter/sec",
            "range": "stddev: 0.00004246790977141366",
            "extra": "mean: 327.2893353752374 usec\nrounds: 1959"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_shallow",
            "value": 1554.4058428064734,
            "unit": "iter/sec",
            "range": "stddev: 0.00004722484032337755",
            "extra": "mean: 643.3326306818972 usec\nrounds: 352"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_deep",
            "value": 1260.077171069749,
            "unit": "iter/sec",
            "range": "stddev: 0.00002002572004625983",
            "extra": "mean: 793.6021879922203 usec\nrounds: 1016"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_argparse_deep",
            "value": 864.6877441974713,
            "unit": "iter/sec",
            "range": "stddev: 0.0007205369542650854",
            "extra": "mean: 1.1564868436155689 msec\nrounds: 697"
          },
          {
            "name": "benchmarks/bench_value_from.py::test_bench_parse_explicit",
            "value": 1585.2621021329087,
            "unit": "iter/sec",
            "range": "stddev: 0.000031511468601255533",
            "extra": "mean: 630.8105130719638 usec\nrounds: 612"
          },
          {
            "name": "benchmarks/bench_value_from.py::test_bench_parse_value_from",
            "value": 1710.6926830589111,
            "unit": "iter/sec",
            "range": "stddev: 0.000022745046348177984",
            "extra": "mean: 584.5585299469964 usec\nrounds: 1319"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-warm]",
            "value": 38456.93365991375,
            "unit": "iter/sec",
            "range": "stddev: 0.0000018147469117965769",
            "extra": "mean: 26.003113218627917 usec\nrounds: 8541"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-cold]",
            "value": 697.365851777345,
            "unit": "iter/sec",
            "range": "stddev: 0.00023065155066179493",
            "extra": "mean: 1.433967547236999 msec\nrounds: 561"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-e2e]",
            "value": 37.73155919554836,
            "unit": "iter/sec",
            "range": "stddev: 0.0009911466957700631",
            "extra": "mean: 26.503012897436317 msec\nrounds: 39"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-rich-e2e]",
            "value": 15.431367331321457,
            "unit": "iter/sec",
            "range": "stddev: 0.0016957267381847924",
            "extra": "mean: 64.80307146666604 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-warm]",
            "value": 35291.781921284535,
            "unit": "iter/sec",
            "range": "stddev: 0.0000021718995743435814",
            "extra": "mean: 28.335208526178107 usec\nrounds: 8210"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-cold]",
            "value": 667.2290388086634,
            "unit": "iter/sec",
            "range": "stddev: 0.0016511382492237713",
            "extra": "mean: 1.4987357291665522 msec\nrounds: 336"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-e2e]",
            "value": 37.93341047932113,
            "unit": "iter/sec",
            "range": "stddev: 0.000887738388393067",
            "extra": "mean: 26.361985051281795 msec\nrounds: 39"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-rich-e2e]",
            "value": 15.91084725448339,
            "unit": "iter/sec",
            "range": "stddev: 0.0013508224204842008",
            "extra": "mean: 62.85020426666582 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-warm]",
            "value": 24885.520805779382,
            "unit": "iter/sec",
            "range": "stddev: 0.0000022344144402618992",
            "extra": "mean: 40.184009320301676 usec\nrounds: 6974"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-cold]",
            "value": 688.9484192405729,
            "unit": "iter/sec",
            "range": "stddev: 0.000257098523830101",
            "extra": "mean: 1.4514874728971712 msec\nrounds: 535"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-e2e]",
            "value": 36.39710676971716,
            "unit": "iter/sec",
            "range": "stddev: 0.0010171121261088262",
            "extra": "mean: 27.47471128205202 msec\nrounds: 39"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-rich-e2e]",
            "value": 15.885581637052649,
            "unit": "iter/sec",
            "range": "stddev: 0.0013772056909794443",
            "extra": "mean: 62.95016593333476 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-warm]",
            "value": 33382.03458283268,
            "unit": "iter/sec",
            "range": "stddev: 0.0000027836827650680216",
            "extra": "mean: 29.956232820939803 usec\nrounds: 4424"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-cold]",
            "value": 676.6670277301807,
            "unit": "iter/sec",
            "range": "stddev: 0.0012671301666964535",
            "extra": "mean: 1.4778317237569725 msec\nrounds: 543"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-e2e]",
            "value": 36.80011777396563,
            "unit": "iter/sec",
            "range": "stddev: 0.002924926544360658",
            "extra": "mean: 27.173826076922325 msec\nrounds: 39"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-rich-e2e]",
            "value": 15.491535309888217,
            "unit": "iter/sec",
            "range": "stddev: 0.0012298996753777242",
            "extra": "mean: 64.55138112500069 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-warm]",
            "value": 7040.936509925234,
            "unit": "iter/sec",
            "range": "stddev: 0.000038389379379832936",
            "extra": "mean: 142.02656118122258 usec\nrounds: 1422"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-rich-warm]",
            "value": 1161.0450480723168,
            "unit": "iter/sec",
            "range": "stddev: 0.00006751079158026466",
            "extra": "mean: 861.2930236086016 usec\nrounds: 593"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-e2e]",
            "value": 36.50178033783298,
            "unit": "iter/sec",
            "range": "stddev: 0.00042472516540115304",
            "extra": "mean: 27.39592400000091 msec\nrounds: 38"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-rich-e2e]",
            "value": 14.119043785823713,
            "unit": "iter/sec",
            "range": "stddev: 0.0023553661647863714",
            "extra": "mean: 70.82632614285497 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-cold]",
            "value": 204.50801728653457,
            "unit": "iter/sec",
            "range": "stddev: 0.00028819766961649357",
            "extra": "mean: 4.889783849397493 msec\nrounds: 166"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-warm]",
            "value": 10063.225864471677,
            "unit": "iter/sec",
            "range": "stddev: 0.00001440200026203188",
            "extra": "mean: 99.37171374941612 usec\nrounds: 4262"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-e2e]",
            "value": 11.149824810143034,
            "unit": "iter/sec",
            "range": "stddev: 0.002274536751259189",
            "extra": "mean: 89.68750783333353 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-cold]",
            "value": 191.1806339574539,
            "unit": "iter/sec",
            "range": "stddev: 0.0028045963192996305",
            "extra": "mean: 5.230655319526474 msec\nrounds: 169"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-warm]",
            "value": 5143.349493976897,
            "unit": "iter/sec",
            "range": "stddev: 0.00001706575144351048",
            "extra": "mean: 194.425831099179 usec\nrounds: 2611"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-e2e]",
            "value": 11.075906353952957,
            "unit": "iter/sec",
            "range": "stddev: 0.0022006792706780734",
            "extra": "mean: 90.2860649090901 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-cold]",
            "value": 202.58884587725274,
            "unit": "iter/sec",
            "range": "stddev: 0.00014542512996835934",
            "extra": "mean: 4.936105912789954 msec\nrounds: 172"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-warm]",
            "value": 4240.0892250608085,
            "unit": "iter/sec",
            "range": "stddev: 0.000011517400549676757",
            "extra": "mean: 235.84409358405864 usec\nrounds: 2447"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-e2e]",
            "value": 11.277271409600358,
            "unit": "iter/sec",
            "range": "stddev: 0.0023153898395019234",
            "extra": "mean: 88.67393216666741 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-cold]",
            "value": 199.02580419647808,
            "unit": "iter/sec",
            "range": "stddev: 0.00011586699124560893",
            "extra": "mean: 5.024474107954369 msec\nrounds: 176"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-warm]",
            "value": 3813.598088349769,
            "unit": "iter/sec",
            "range": "stddev: 0.000012438933607902655",
            "extra": "mean: 262.2195566582956 usec\nrounds: 2418"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-e2e]",
            "value": 11.492453578043762,
            "unit": "iter/sec",
            "range": "stddev: 0.0015969795961091164",
            "extra": "mean: 87.01362100000054 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_help[cappa-warm]",
            "value": 151.53268150418165,
            "unit": "iter/sec",
            "range": "stddev: 0.00012337989943859133",
            "extra": "mean: 6.5992364820152964 msec\nrounds: 139"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_help[cappa-e2e]",
            "value": 8.217044224616737,
            "unit": "iter/sec",
            "range": "stddev: 0.0023631088519808514",
            "extra": "mean: 121.69826188889014 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-warm]",
            "value": 9144.15831173237,
            "unit": "iter/sec",
            "range": "stddev: 0.000007193246162182942",
            "extra": "mean: 109.35943647398959 usec\nrounds: 1645"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-cold]",
            "value": 2031.706813226524,
            "unit": "iter/sec",
            "range": "stddev: 0.000022950752860182882",
            "extra": "mean: 492.1970008122947 usec\nrounds: 1231"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-e2e]",
            "value": 22.369030732848806,
            "unit": "iter/sec",
            "range": "stddev: 0.00127317686719745",
            "extra": "mean: 44.70466386956611 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-rich-e2e]",
            "value": 17.224989040313233,
            "unit": "iter/sec",
            "range": "stddev: 0.0012165052374839497",
            "extra": "mean: 58.05518933333471 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-warm]",
            "value": 8212.868395070149,
            "unit": "iter/sec",
            "range": "stddev: 0.000008347210182815625",
            "extra": "mean: 121.76013931993107 usec\nrounds: 2383"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-cold]",
            "value": 1982.3541315925786,
            "unit": "iter/sec",
            "range": "stddev: 0.000024699127162098687",
            "extra": "mean: 504.45073564965026 usec\nrounds: 1324"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-e2e]",
            "value": 21.580897185444208,
            "unit": "iter/sec",
            "range": "stddev: 0.002253394232269738",
            "extra": "mean: 46.337276499999994 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-rich-e2e]",
            "value": 17.285234616201585,
            "unit": "iter/sec",
            "range": "stddev: 0.0016081967642911233",
            "extra": "mean: 57.8528450555535 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-warm]",
            "value": 7238.852282176259,
            "unit": "iter/sec",
            "range": "stddev: 0.000006547213164075401",
            "extra": "mean: 138.14344609051258 usec\nrounds: 2430"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-cold]",
            "value": 1906.9695707280905,
            "unit": "iter/sec",
            "range": "stddev: 0.000016706756681097818",
            "extra": "mean: 524.3922165041129 usec\nrounds: 1127"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-e2e]",
            "value": 21.98586952775255,
            "unit": "iter/sec",
            "range": "stddev: 0.0013481873754791567",
            "extra": "mean: 45.48375940909273 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-rich-e2e]",
            "value": 17.10933202594691,
            "unit": "iter/sec",
            "range": "stddev: 0.0009391200801669103",
            "extra": "mean: 58.447635388889786 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-warm]",
            "value": 7642.19533951486,
            "unit": "iter/sec",
            "range": "stddev: 0.000006418724719077819",
            "extra": "mean: 130.85245215198617 usec\nrounds: 2393"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-cold]",
            "value": 1922.3117242763904,
            "unit": "iter/sec",
            "range": "stddev: 0.000026738522731145032",
            "extra": "mean: 520.2069921185268 usec\nrounds: 1015"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-e2e]",
            "value": 21.79616781838146,
            "unit": "iter/sec",
            "range": "stddev: 0.003623228248700954",
            "extra": "mean: 45.87962472727272 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-rich-e2e]",
            "value": 17.071234368779304,
            "unit": "iter/sec",
            "range": "stddev: 0.001821178249183493",
            "extra": "mean: 58.57807223529472 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-warm]",
            "value": 5004.589617007063,
            "unit": "iter/sec",
            "range": "stddev: 0.000012885356952118845",
            "extra": "mean: 199.81658368184813 usec\nrounds: 478"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-rich-warm]",
            "value": 200.24887502326564,
            "unit": "iter/sec",
            "range": "stddev: 0.00012214699336709",
            "extra": "mean: 4.9937858571430995 msec\nrounds: 56"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-e2e]",
            "value": 20.612957566027656,
            "unit": "iter/sec",
            "range": "stddev: 0.0009854842416987563",
            "extra": "mean: 48.51317414285596 msec\nrounds: 21"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-rich-e2e]",
            "value": 8.359889831551154,
            "unit": "iter/sec",
            "range": "stddev: 0.002124113904458208",
            "extra": "mean: 119.61880122222288 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-warm]",
            "value": 109.33339006889202,
            "unit": "iter/sec",
            "range": "stddev: 0.00023561944540132965",
            "extra": "mean: 9.146336717172042 msec\nrounds: 99"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-cold]",
            "value": 82.99556962058345,
            "unit": "iter/sec",
            "range": "stddev: 0.00026926648979909174",
            "extra": "mean: 12.048835914634092 msec\nrounds: 82"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-e2e]",
            "value": 10.389060120223416,
            "unit": "iter/sec",
            "range": "stddev: 0.002386553570124516",
            "extra": "mean: 96.25509800000032 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-warm]",
            "value": 97.35399959758408,
            "unit": "iter/sec",
            "range": "stddev: 0.00009455357706459129",
            "extra": "mean: 10.271791648350684 msec\nrounds: 91"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-cold]",
            "value": 75.08758455451378,
            "unit": "iter/sec",
            "range": "stddev: 0.00026199369920402245",
            "extra": "mean: 13.317780907894265 msec\nrounds: 76"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-e2e]",
            "value": 10.162497956143733,
            "unit": "iter/sec",
            "range": "stddev: 0.0034378328901100816",
            "extra": "mean: 98.40100380000081 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-warm]",
            "value": 83.4242446464535,
            "unit": "iter/sec",
            "range": "stddev: 0.00013447821571210144",
            "extra": "mean: 11.98692303703719 msec\nrounds: 81"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-cold]",
            "value": 66.21957922445749,
            "unit": "iter/sec",
            "range": "stddev: 0.00026111589262508195",
            "extra": "mean: 15.101273848485292 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-e2e]",
            "value": 10.263030711209389,
            "unit": "iter/sec",
            "range": "stddev: 0.0018932755915997725",
            "extra": "mean: 97.437104899997 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-warm]",
            "value": 92.71319844232497,
            "unit": "iter/sec",
            "range": "stddev: 0.00018332653042528837",
            "extra": "mean: 10.785950833333402 msec\nrounds: 90"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-cold]",
            "value": 72.49892396492916,
            "unit": "iter/sec",
            "range": "stddev: 0.00026888958172283155",
            "extra": "mean: 13.793308166666622 msec\nrounds: 72"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-e2e]",
            "value": 10.279818452574654,
            "unit": "iter/sec",
            "range": "stddev: 0.0016635276504437721",
            "extra": "mean: 97.27798254545466 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_help[cyclopts-warm]",
            "value": 83.34432783924102,
            "unit": "iter/sec",
            "range": "stddev: 0.009470911867944305",
            "extra": "mean: 11.998417000000927 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_help[cyclopts-e2e]",
            "value": 5.218681630187858,
            "unit": "iter/sec",
            "range": "stddev: 0.0031074466103332243",
            "extra": "mean: 191.61927683333366 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-warm]",
            "value": 6708.320867115411,
            "unit": "iter/sec",
            "range": "stddev: 0.00003988414200528859",
            "extra": "mean: 149.06859999825883 usec\nrounds: 5"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-cold]",
            "value": 165.93138479103152,
            "unit": "iter/sec",
            "range": "stddev: 0.0026208504359275116",
            "extra": "mean: 6.026587443113108 msec\nrounds: 167"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-e2e]",
            "value": 6.0874489698936065,
            "unit": "iter/sec",
            "range": "stddev: 0.0031759203247934678",
            "extra": "mean: 164.27242428571478 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-warm]",
            "value": 8031.0660910850165,
            "unit": "iter/sec",
            "range": "stddev: 0.000009656390666292615",
            "extra": "mean: 124.51647000017374 usec\nrounds: 1000"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-cold]",
            "value": 173.59792475137232,
            "unit": "iter/sec",
            "range": "stddev: 0.00008849870968504541",
            "extra": "mean: 5.760437525000395 msec\nrounds: 160"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-e2e]",
            "value": 5.988348250096348,
            "unit": "iter/sec",
            "range": "stddev: 0.0038410032482287092",
            "extra": "mean: 166.99095614285804 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-warm]",
            "value": 7082.357804388151,
            "unit": "iter/sec",
            "range": "stddev: 0.000008127444423061762",
            "extra": "mean: 141.1959163345872 usec\nrounds: 753"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-cold]",
            "value": 158.72349250601007,
            "unit": "iter/sec",
            "range": "stddev: 0.0023168095100333194",
            "extra": "mean: 6.300264593548652 msec\nrounds: 155"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-e2e]",
            "value": 5.929754938738887,
            "unit": "iter/sec",
            "range": "stddev: 0.0031467466746247967",
            "extra": "mean: 168.64103328571542 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-warm]",
            "value": 7570.946553732905,
            "unit": "iter/sec",
            "range": "stddev: 0.000006726268556841975",
            "extra": "mean: 132.08388051649146 usec\nrounds: 929"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-cold]",
            "value": 171.63310246808084,
            "unit": "iter/sec",
            "range": "stddev: 0.0001665449156842688",
            "extra": "mean: 5.826381890323128 msec\nrounds: 155"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-e2e]",
            "value": 6.104318690363102,
            "unit": "iter/sec",
            "range": "stddev: 0.002974547480328079",
            "extra": "mean: 163.8184457142943 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_help[typer-warm]",
            "value": 169.4185089178089,
            "unit": "iter/sec",
            "range": "stddev: 0.004235554265105188",
            "extra": "mean: 5.902542800002664 msec\nrounds: 40"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_help[typer-e2e]",
            "value": 6.211087354717135,
            "unit": "iter/sec",
            "range": "stddev: 0.003300943846350253",
            "extra": "mean: 161.0024047142937 msec\nrounds: 7"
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
          "id": "7ba8adcbf8472ec49b6a50c83d8f5724cffb425f",
          "message": "Merge pull request #304 from arod19/parse-newtype\n\nfix: Parse NewType annotations as the type they wrap",
          "timestamp": "2026-12-29T14:30:12-05:00",
          "tree_id": "51fc4336cc73fe0d9ba1338112847c5bf3c0b0d8",
          "url": "https://github.com/DanCardin/cappa/commit/7ba8adcbf8472ec49b6a50c83d8f5724cffb425f"
        },
        "date": 1798572729589,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_arg_propagation.py::test_bench_parse_no_sub",
            "value": 902.3948543386249,
            "unit": "iter/sec",
            "range": "stddev: 0.00015712354692089912",
            "extra": "mean: 1.1081623473273359 msec\nrounds: 262"
          },
          {
            "name": "benchmarks/bench_arg_propagation.py::test_bench_parse_with_sub",
            "value": 814.3142315327157,
            "unit": "iter/sec",
            "range": "stddev: 0.00009944306098476786",
            "extra": "mean: 1.228027168477436 msec\nrounds: 736"
          },
          {
            "name": "benchmarks/bench_attr_docstring.py::test_bench_parse",
            "value": 628.6372699866021,
            "unit": "iter/sec",
            "range": "stddev: 0.00007169762517098584",
            "extra": "mean: 1.5907424642851873 msec\nrounds: 308"
          },
          {
            "name": "benchmarks/bench_attr_docstring.py::test_bench_help",
            "value": 82.73567597553311,
            "unit": "iter/sec",
            "range": "stddev: 0.0002960130979637976",
            "extra": "mean: 12.086684349998222 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/bench_destructured.py::test_bench_parse_defaults",
            "value": 594.1152393863314,
            "unit": "iter/sec",
            "range": "stddev: 0.000049926434914671405",
            "extra": "mean: 1.683175137929321 msec\nrounds: 203"
          },
          {
            "name": "benchmarks/bench_destructured.py::test_bench_parse_full",
            "value": 425.38648434218754,
            "unit": "iter/sec",
            "range": "stddev: 0.00047856796099564585",
            "extra": "mean: 2.350803414796753 msec\nrounds: 446"
          },
          {
            "name": "benchmarks/bench_docstring.py::test_bench_parse",
            "value": 614.3963394363525,
            "unit": "iter/sec",
            "range": "stddev: 0.0001157544639947844",
            "extra": "mean: 1.6276138639064817 msec\nrounds: 169"
          },
          {
            "name": "benchmarks/bench_docstring.py::test_bench_help",
            "value": 80.23591617847785,
            "unit": "iter/sec",
            "range": "stddev: 0.0020204710714915274",
            "extra": "mean: 12.463246481483262 msec\nrounds: 81"
          },
          {
            "name": "benchmarks/bench_explicit_parsers.py::test_bench_parse",
            "value": 738.9009907458919,
            "unit": "iter/sec",
            "range": "stddev: 0.00008782138568727958",
            "extra": "mean: 1.3533612926821748 msec\nrounds: 369"
          },
          {
            "name": "benchmarks/bench_explicit_parsers.py::test_bench_parse_argparse",
            "value": 889.0520844691496,
            "unit": "iter/sec",
            "range": "stddev: 0.00010812067135141203",
            "extra": "mean: 1.124793493507298 msec\nrounds: 693"
          },
          {
            "name": "benchmarks/bench_function_command.py::test_bench_invoke",
            "value": 852.4393774212118,
            "unit": "iter/sec",
            "range": "stddev: 0.000033043528128177206",
            "extra": "mean: 1.1731039490751665 msec\nrounds: 432"
          },
          {
            "name": "benchmarks/bench_function_command.py::test_bench_invoke_argparse",
            "value": 996.4149081881549,
            "unit": "iter/sec",
            "range": "stddev: 0.000055626137654972117",
            "extra": "mean: 1.0035979909397021 msec\nrounds: 883"
          },
          {
            "name": "benchmarks/bench_many_options.py::test_bench_parse",
            "value": 575.3975321954475,
            "unit": "iter/sec",
            "range": "stddev: 0.00006555121208089475",
            "extra": "mean: 1.7379288996677973 msec\nrounds: 299"
          },
          {
            "name": "benchmarks/bench_many_options.py::test_bench_parse_argparse",
            "value": 674.5961041669171,
            "unit": "iter/sec",
            "range": "stddev: 0.00010181560209398837",
            "extra": "mean: 1.4823684777055388 msec\nrounds: 628"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_parse",
            "value": 1625.4706961126608,
            "unit": "iter/sec",
            "range": "stddev: 0.000019542338034818622",
            "extra": "mean: 615.2064152196136 usec\nrounds: 749"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_invoke",
            "value": 1381.7467755523974,
            "unit": "iter/sec",
            "range": "stddev: 0.000020179284979185315",
            "extra": "mean: 723.7216092653576 usec\nrounds: 1144"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_parse_argparse",
            "value": 2046.7145200205798,
            "unit": "iter/sec",
            "range": "stddev: 0.00004346844519403762",
            "extra": "mean: 488.5879248025001 usec\nrounds: 1649"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_shallow",
            "value": 1008.515651299734,
            "unit": "iter/sec",
            "range": "stddev: 0.00002331587527442542",
            "extra": "mean: 991.5562527078687 usec\nrounds: 277"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_deep",
            "value": 814.5402891981664,
            "unit": "iter/sec",
            "range": "stddev: 0.000044976507357609075",
            "extra": "mean: 1.2276863566618665 msec\nrounds: 743"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_argparse_deep",
            "value": 625.0723189185404,
            "unit": "iter/sec",
            "range": "stddev: 0.00014884610780812894",
            "extra": "mean: 1.5998148849882443 msec\nrounds: 513"
          },
          {
            "name": "benchmarks/bench_value_from.py::test_bench_parse_explicit",
            "value": 1004.3523681279978,
            "unit": "iter/sec",
            "range": "stddev: 0.000033684892663132375",
            "extra": "mean: 995.6664928902294 usec\nrounds: 422"
          },
          {
            "name": "benchmarks/bench_value_from.py::test_bench_parse_value_from",
            "value": 1096.707917972012,
            "unit": "iter/sec",
            "range": "stddev: 0.00003157803477252967",
            "extra": "mean: 911.8198050846206 usec\nrounds: 944"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-warm]",
            "value": 22950.2403269607,
            "unit": "iter/sec",
            "range": "stddev: 0.0000037031296022809115",
            "extra": "mean: 43.572528468264196 usec\nrounds: 7605"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-cold]",
            "value": 443.26986669664774,
            "unit": "iter/sec",
            "range": "stddev: 0.0008760262897479774",
            "extra": "mean: 2.2559620563703944 msec\nrounds: 408"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-e2e]",
            "value": 33.993776759292835,
            "unit": "iter/sec",
            "range": "stddev: 0.0005649919287739768",
            "extra": "mean: 29.41714911764346 msec\nrounds: 34"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-rich-e2e]",
            "value": 12.846310376328091,
            "unit": "iter/sec",
            "range": "stddev: 0.0026630928574319303",
            "extra": "mean: 77.84336285714387 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-warm]",
            "value": 21084.407711088217,
            "unit": "iter/sec",
            "range": "stddev: 0.000006532105899981665",
            "extra": "mean: 47.42841315263049 usec\nrounds: 4364"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-cold]",
            "value": 443.51073467055403,
            "unit": "iter/sec",
            "range": "stddev: 0.00026648750717552433",
            "extra": "mean: 2.254736857142396 msec\nrounds: 413"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-e2e]",
            "value": 34.418030749593356,
            "unit": "iter/sec",
            "range": "stddev: 0.0004980392434741808",
            "extra": "mean: 29.054538514287742 msec\nrounds: 35"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-rich-e2e]",
            "value": 13.608439789499036,
            "unit": "iter/sec",
            "range": "stddev: 0.001086435902855389",
            "extra": "mean: 73.4838097142959 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-warm]",
            "value": 14945.785701500916,
            "unit": "iter/sec",
            "range": "stddev: 0.0000052931926302494674",
            "extra": "mean: 66.90849313459486 usec\nrounds: 5025"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-cold]",
            "value": 434.97369585692115,
            "unit": "iter/sec",
            "range": "stddev: 0.0012259666314339958",
            "extra": "mean: 2.2989895929912434 msec\nrounds: 371"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-e2e]",
            "value": 34.272057757566564,
            "unit": "iter/sec",
            "range": "stddev: 0.000646594811722377",
            "extra": "mean: 29.178288828578452 msec\nrounds: 35"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-rich-e2e]",
            "value": 13.546752169843701,
            "unit": "iter/sec",
            "range": "stddev: 0.001488589632879088",
            "extra": "mean: 73.81843171428874 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-warm]",
            "value": 19133.064848060825,
            "unit": "iter/sec",
            "range": "stddev: 0.000008530963319523471",
            "extra": "mean: 52.26554176976785 usec\nrounds: 4046"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-cold]",
            "value": 447.36027851863645,
            "unit": "iter/sec",
            "range": "stddev: 0.00024250211525629034",
            "extra": "mean: 2.235334802882687 msec\nrounds: 416"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-e2e]",
            "value": 34.96140949132002,
            "unit": "iter/sec",
            "range": "stddev: 0.000766634654361896",
            "extra": "mean: 28.602965799999378 msec\nrounds: 35"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-rich-e2e]",
            "value": 13.75122109001435,
            "unit": "iter/sec",
            "range": "stddev: 0.001178691950017996",
            "extra": "mean: 72.72081464286576 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-warm]",
            "value": 4134.974776071141,
            "unit": "iter/sec",
            "range": "stddev: 0.00004052037226506904",
            "extra": "mean: 241.83944380675354 usec\nrounds: 1219"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-rich-warm]",
            "value": 785.0238747598555,
            "unit": "iter/sec",
            "range": "stddev: 0.0009925566911349918",
            "extra": "mean: 1.2738466079212014 msec\nrounds: 505"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-e2e]",
            "value": 31.620866171738,
            "unit": "iter/sec",
            "range": "stddev: 0.0021190931891899895",
            "extra": "mean: 31.62468714705155 msec\nrounds: 34"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-rich-e2e]",
            "value": 12.220907079231282,
            "unit": "iter/sec",
            "range": "stddev: 0.004300832166792471",
            "extra": "mean: 81.82698661537503 msec\nrounds: 13"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-cold]",
            "value": 138.46326803630282,
            "unit": "iter/sec",
            "range": "stddev: 0.00011024384243217824",
            "extra": "mean: 7.222132007875303 msec\nrounds: 127"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-warm]",
            "value": 6179.011938731488,
            "unit": "iter/sec",
            "range": "stddev: 0.000011005204907659285",
            "extra": "mean: 161.83817249676548 usec\nrounds: 3316"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-e2e]",
            "value": 9.681123183930815,
            "unit": "iter/sec",
            "range": "stddev: 0.001482368314198833",
            "extra": "mean: 103.2937997999909 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-cold]",
            "value": 133.94646177052692,
            "unit": "iter/sec",
            "range": "stddev: 0.0002329127426087583",
            "extra": "mean: 7.465669393441464 msec\nrounds: 122"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-warm]",
            "value": 3163.794799007668,
            "unit": "iter/sec",
            "range": "stddev: 0.000013978088563083139",
            "extra": "mean: 316.07612488447495 usec\nrounds: 2178"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-e2e]",
            "value": 9.750146784802997,
            "unit": "iter/sec",
            "range": "stddev: 0.0010986781199623548",
            "extra": "mean: 102.56255850000571 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-cold]",
            "value": 133.52292990955274,
            "unit": "iter/sec",
            "range": "stddev: 0.00013978271163412592",
            "extra": "mean: 7.489350336136206 msec\nrounds: 119"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-warm]",
            "value": 2610.2516443279087,
            "unit": "iter/sec",
            "range": "stddev: 0.00001604013646313122",
            "extra": "mean: 383.1048252274855 usec\nrounds: 1974"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-e2e]",
            "value": 9.729557056914496,
            "unit": "iter/sec",
            "range": "stddev: 0.0015330401327767515",
            "extra": "mean: 102.77960179999468 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-cold]",
            "value": 133.51140851541024,
            "unit": "iter/sec",
            "range": "stddev: 0.00008969524246982249",
            "extra": "mean: 7.489996631146149 msec\nrounds: 122"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-warm]",
            "value": 2299.775126408186,
            "unit": "iter/sec",
            "range": "stddev: 0.00002433225972154176",
            "extra": "mean: 434.82512203782767 usec\nrounds: 1688"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-e2e]",
            "value": 9.683034230910458,
            "unit": "iter/sec",
            "range": "stddev: 0.0019231847435012693",
            "extra": "mean: 103.27341369999203 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_help[cappa-warm]",
            "value": 102.42215731258216,
            "unit": "iter/sec",
            "range": "stddev: 0.00011938116545595863",
            "extra": "mean: 9.763512371137626 msec\nrounds: 97"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_help[cappa-e2e]",
            "value": 6.916834574884667,
            "unit": "iter/sec",
            "range": "stddev: 0.001675423230719256",
            "extra": "mean: 144.5748035714262 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-warm]",
            "value": 5219.799640693494,
            "unit": "iter/sec",
            "range": "stddev: 0.000010231729640550208",
            "extra": "mean: 191.5782345751381 usec\nrounds: 1394"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-cold]",
            "value": 1312.772637523121,
            "unit": "iter/sec",
            "range": "stddev: 0.00003406264833281612",
            "extra": "mean: 761.7465290004475 usec\nrounds: 1000"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-e2e]",
            "value": 20.259627707920288,
            "unit": "iter/sec",
            "range": "stddev: 0.0009761621602836767",
            "extra": "mean: 49.35924857143651 msec\nrounds: 21"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-rich-e2e]",
            "value": 15.68775706436778,
            "unit": "iter/sec",
            "range": "stddev: 0.0010584222527929557",
            "extra": "mean: 63.74397537499732 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-warm]",
            "value": 4743.605113985126,
            "unit": "iter/sec",
            "range": "stddev: 0.000013580644054066534",
            "extra": "mean: 210.8101277342403 usec\nrounds: 2286"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-cold]",
            "value": 1289.9726984675856,
            "unit": "iter/sec",
            "range": "stddev: 0.000021539163109143425",
            "extra": "mean: 775.2102049818134 usec\nrounds: 1044"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-e2e]",
            "value": 19.798295499998293,
            "unit": "iter/sec",
            "range": "stddev: 0.00116978376360969",
            "extra": "mean: 50.5093986500043 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-rich-e2e]",
            "value": 15.421090504459658,
            "unit": "iter/sec",
            "range": "stddev: 0.0012395873157934137",
            "extra": "mean: 64.84625712499437 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-warm]",
            "value": 4366.1986886309305,
            "unit": "iter/sec",
            "range": "stddev: 0.000010301223582507365",
            "extra": "mean: 229.03217909067737 usec\nrounds: 2066"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-cold]",
            "value": 1256.2877931681633,
            "unit": "iter/sec",
            "range": "stddev: 0.000018840925614038815",
            "extra": "mean: 795.99595366453 usec\nrounds: 928"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-e2e]",
            "value": 19.95454558053143,
            "unit": "iter/sec",
            "range": "stddev: 0.0008109659394448875",
            "extra": "mean: 50.11389489999942 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-rich-e2e]",
            "value": 15.513997875464492,
            "unit": "iter/sec",
            "range": "stddev: 0.0016617607079600551",
            "extra": "mean: 64.45791781250065 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-warm]",
            "value": 4512.04061739222,
            "unit": "iter/sec",
            "range": "stddev: 0.000014342309208950634",
            "extra": "mean: 221.62921054951858 usec\nrounds: 2275"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-cold]",
            "value": 1281.8862182845944,
            "unit": "iter/sec",
            "range": "stddev: 0.000019763307122075073",
            "extra": "mean: 780.1004377269838 usec\nrounds: 827"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-e2e]",
            "value": 20.137898590247044,
            "unit": "iter/sec",
            "range": "stddev: 0.0009892338873445537",
            "extra": "mean: 49.65761424999471 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-rich-e2e]",
            "value": 15.513337782195778,
            "unit": "iter/sec",
            "range": "stddev: 0.0011399299563209571",
            "extra": "mean: 64.46066050000354 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-warm]",
            "value": 3023.2318828095126,
            "unit": "iter/sec",
            "range": "stddev: 0.00001805220171549933",
            "extra": "mean: 330.7718490553534 usec\nrounds: 424"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-rich-warm]",
            "value": 140.6007201820676,
            "unit": "iter/sec",
            "range": "stddev: 0.00009857350920905674",
            "extra": "mean: 7.112339102566996 msec\nrounds: 39"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-e2e]",
            "value": 18.290843951524966,
            "unit": "iter/sec",
            "range": "stddev: 0.001209772583210508",
            "extra": "mean: 54.67216289473766 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-rich-e2e]",
            "value": 7.340530781264907,
            "unit": "iter/sec",
            "range": "stddev: 0.001982390884124697",
            "extra": "mean: 136.22993075000522 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-warm]",
            "value": 76.59342882152359,
            "unit": "iter/sec",
            "range": "stddev: 0.00013776591381345983",
            "extra": "mean: 13.055950299994784 msec\nrounds: 70"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-cold]",
            "value": 57.77554734432425,
            "unit": "iter/sec",
            "range": "stddev: 0.0002241573385538508",
            "extra": "mean: 17.308360473684683 msec\nrounds: 57"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-e2e]",
            "value": 8.937368938326715,
            "unit": "iter/sec",
            "range": "stddev: 0.0016350948765170097",
            "extra": "mean: 111.88975266665263 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-warm]",
            "value": 67.04608050501247,
            "unit": "iter/sec",
            "range": "stddev: 0.00016214116148266283",
            "extra": "mean: 14.915114984614775 msec\nrounds: 65"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-cold]",
            "value": 51.785103472231064,
            "unit": "iter/sec",
            "range": "stddev: 0.00046566568068548013",
            "extra": "mean: 19.310572596156614 msec\nrounds: 52"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-e2e]",
            "value": 8.857800214743648,
            "unit": "iter/sec",
            "range": "stddev: 0.000721395359856321",
            "extra": "mean: 112.89484699999421 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-warm]",
            "value": 56.88102640697761,
            "unit": "iter/sec",
            "range": "stddev: 0.00022125695669032938",
            "extra": "mean: 17.58055476786069 msec\nrounds: 56"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-cold]",
            "value": 45.534804687341634,
            "unit": "iter/sec",
            "range": "stddev: 0.00030361999230902616",
            "extra": "mean: 21.961222999996597 msec\nrounds: 46"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-e2e]",
            "value": 8.539695566950183,
            "unit": "iter/sec",
            "range": "stddev: 0.0009055362460818864",
            "extra": "mean: 117.1001931111151 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-warm]",
            "value": 63.627420485198364,
            "unit": "iter/sec",
            "range": "stddev: 0.0002921702304279163",
            "extra": "mean: 15.716494435486817 msec\nrounds: 62"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-cold]",
            "value": 48.66862985125429,
            "unit": "iter/sec",
            "range": "stddev: 0.00038464858384657495",
            "extra": "mean: 20.547116346942484 msec\nrounds: 49"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-e2e]",
            "value": 7.663575914569348,
            "unit": "iter/sec",
            "range": "stddev: 0.004898112987343128",
            "extra": "mean: 130.4873874999899 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_help[cyclopts-warm]",
            "value": 54.74752253189703,
            "unit": "iter/sec",
            "range": "stddev: 0.012084019545095104",
            "extra": "mean: 18.265666714276968 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_help[cyclopts-e2e]",
            "value": 3.8798122681135845,
            "unit": "iter/sec",
            "range": "stddev: 0.006861488202587157",
            "extra": "mean: 257.7444295999953 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-warm]",
            "value": 4016.3255601787155,
            "unit": "iter/sec",
            "range": "stddev: 0.000051989582984725205",
            "extra": "mean: 248.9837999974043 usec\nrounds: 5"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-cold]",
            "value": 107.93057940684409,
            "unit": "iter/sec",
            "range": "stddev: 0.0003739392893601244",
            "extra": "mean: 9.265214784315223 msec\nrounds: 102"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-e2e]",
            "value": 4.341212299093737,
            "unit": "iter/sec",
            "range": "stddev: 0.007750897971463159",
            "extra": "mean: 230.35040239998352 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-warm]",
            "value": 4687.396257750795,
            "unit": "iter/sec",
            "range": "stddev: 0.000014764115665400937",
            "extra": "mean: 213.33805486285922 usec\nrounds: 802"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-cold]",
            "value": 108.51035950219911,
            "unit": "iter/sec",
            "range": "stddev: 0.00009969855881676713",
            "extra": "mean: 9.215709952373107 msec\nrounds: 21"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-e2e]",
            "value": 4.388296652954153,
            "unit": "iter/sec",
            "range": "stddev: 0.007298236665086785",
            "extra": "mean: 227.87885120000055 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-warm]",
            "value": 4160.365510626211,
            "unit": "iter/sec",
            "range": "stddev: 0.000018326047038559134",
            "extra": "mean: 240.36349629518048 usec\nrounds: 540"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-cold]",
            "value": 105.07277807659199,
            "unit": "iter/sec",
            "range": "stddev: 0.00013247296540462445",
            "extra": "mean: 9.517212909998989 msec\nrounds: 100"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-e2e]",
            "value": 4.7371932923505495,
            "unit": "iter/sec",
            "range": "stddev: 0.004466787200342057",
            "extra": "mean: 211.0954606000064 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-warm]",
            "value": 4366.393193638458,
            "unit": "iter/sec",
            "range": "stddev: 0.000044703612565987344",
            "extra": "mean: 229.0219766412546 usec\nrounds: 685"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-cold]",
            "value": 111.44852606426086,
            "unit": "iter/sec",
            "range": "stddev: 0.000242579161754794",
            "extra": "mean: 8.972752133333762 msec\nrounds: 105"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-e2e]",
            "value": 4.643571781920827,
            "unit": "iter/sec",
            "range": "stddev: 0.0023162605418037764",
            "extra": "mean: 215.35146799999438 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_help[typer-warm]",
            "value": 120.57776925385649,
            "unit": "iter/sec",
            "range": "stddev: 0.00013766032696511642",
            "extra": "mean: 8.293402724134546 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_help[typer-e2e]",
            "value": 4.593534996924367,
            "unit": "iter/sec",
            "range": "stddev: 0.003874636987287527",
            "extra": "mean: 217.6972638000052 msec\nrounds: 5"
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
          "id": "074bcf282b1e4432d222751ac7087e31c01f9e77",
          "message": "Merge pull request #303 from Saurabh-1785/fix/flag-explicit-value\n\nfix: Error on an explicit value for options which do not take one.",
          "timestamp": "2026-12-30T10:43:56-05:00",
          "tree_id": "2c0e22115adeac00be8d7db62af29c1bd74c06da",
          "url": "https://github.com/DanCardin/cappa/commit/074bcf282b1e4432d222751ac7087e31c01f9e77"
        },
        "date": 1798645727328,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_arg_propagation.py::test_bench_parse_no_sub",
            "value": 1500.8656493983674,
            "unit": "iter/sec",
            "range": "stddev: 0.000052841737686737255",
            "extra": "mean: 666.2821555019646 usec\nrounds: 418"
          },
          {
            "name": "benchmarks/bench_arg_propagation.py::test_bench_parse_with_sub",
            "value": 1319.8029163724832,
            "unit": "iter/sec",
            "range": "stddev: 0.00005531654801670922",
            "extra": "mean: 757.6888849045198 usec\nrounds: 1060"
          },
          {
            "name": "benchmarks/bench_attr_docstring.py::test_bench_parse",
            "value": 999.7734274536144,
            "unit": "iter/sec",
            "range": "stddev: 0.00004794219607885614",
            "extra": "mean: 1.000226623893138 msec\nrounds: 452"
          },
          {
            "name": "benchmarks/bench_attr_docstring.py::test_bench_help",
            "value": 140.89289649144456,
            "unit": "iter/sec",
            "range": "stddev: 0.00008000538867066289",
            "extra": "mean: 7.097589906249979 msec\nrounds: 32"
          },
          {
            "name": "benchmarks/bench_destructured.py::test_bench_parse_defaults",
            "value": 983.9468705875338,
            "unit": "iter/sec",
            "range": "stddev: 0.000019539626662362207",
            "extra": "mean: 1.0163150368097422 msec\nrounds: 326"
          },
          {
            "name": "benchmarks/bench_destructured.py::test_bench_parse_full",
            "value": 806.868573697632,
            "unit": "iter/sec",
            "range": "stddev: 0.00002437264700218817",
            "extra": "mean: 1.2393592123898267 msec\nrounds: 678"
          },
          {
            "name": "benchmarks/bench_docstring.py::test_bench_parse",
            "value": 1006.549483536502,
            "unit": "iter/sec",
            "range": "stddev: 0.000051672376026899074",
            "extra": "mean: 993.4931330812566 usec\nrounds: 263"
          },
          {
            "name": "benchmarks/bench_docstring.py::test_bench_help",
            "value": 135.53669636341724,
            "unit": "iter/sec",
            "range": "stddev: 0.001337970368494326",
            "extra": "mean: 7.37807565648996 msec\nrounds: 131"
          },
          {
            "name": "benchmarks/bench_explicit_parsers.py::test_bench_parse",
            "value": 1260.8191546466037,
            "unit": "iter/sec",
            "range": "stddev: 0.00008248845576399466",
            "extra": "mean: 793.135158452039 usec\nrounds: 568"
          },
          {
            "name": "benchmarks/bench_explicit_parsers.py::test_bench_parse_argparse",
            "value": 1458.60616627123,
            "unit": "iter/sec",
            "range": "stddev: 0.00005073398367866191",
            "extra": "mean: 685.5860225494539 usec\nrounds: 1020"
          },
          {
            "name": "benchmarks/bench_function_command.py::test_bench_invoke",
            "value": 1356.5647549263597,
            "unit": "iter/sec",
            "range": "stddev: 0.00003377462740461961",
            "extra": "mean: 737.1561116920543 usec\nrounds: 573"
          },
          {
            "name": "benchmarks/bench_function_command.py::test_bench_invoke_argparse",
            "value": 1546.4127853089815,
            "unit": "iter/sec",
            "range": "stddev: 0.00004538069048412312",
            "extra": "mean: 646.657871365306 usec\nrounds: 1135"
          },
          {
            "name": "benchmarks/bench_many_options.py::test_bench_parse",
            "value": 916.6943702783495,
            "unit": "iter/sec",
            "range": "stddev: 0.00005196759282700848",
            "extra": "mean: 1.0908761223180143 msec\nrounds: 466"
          },
          {
            "name": "benchmarks/bench_many_options.py::test_bench_parse_argparse",
            "value": 1028.8846238043975,
            "unit": "iter/sec",
            "range": "stddev: 0.00007795885178722357",
            "extra": "mean: 971.9262751759338 usec\nrounds: 854"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_parse",
            "value": 2734.371675229044,
            "unit": "iter/sec",
            "range": "stddev: 0.000013857331486677986",
            "extra": "mean: 365.7147303927639 usec\nrounds: 1020"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_invoke",
            "value": 2348.3767174024206,
            "unit": "iter/sec",
            "range": "stddev: 0.000013722600054424599",
            "extra": "mean: 425.82605788483414 usec\nrounds: 1503"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_parse_argparse",
            "value": 3209.777049793717,
            "unit": "iter/sec",
            "range": "stddev: 0.000034514836720091415",
            "extra": "mean: 311.54811829197513 usec\nrounds: 1733"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_shallow",
            "value": 1593.4715700706497,
            "unit": "iter/sec",
            "range": "stddev: 0.000015851071301642275",
            "extra": "mean: 627.5606159422493 usec\nrounds: 414"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_deep",
            "value": 1290.601849082174,
            "unit": "iter/sec",
            "range": "stddev: 0.000019546267311919628",
            "extra": "mean: 774.8323006906903 usec\nrounds: 868"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_argparse_deep",
            "value": 928.7272347894834,
            "unit": "iter/sec",
            "range": "stddev: 0.000656960818965957",
            "extra": "mean: 1.0767424089018691 msec\nrounds: 719"
          },
          {
            "name": "benchmarks/bench_value_from.py::test_bench_parse_explicit",
            "value": 1656.887719984071,
            "unit": "iter/sec",
            "range": "stddev: 0.000015858502471778452",
            "extra": "mean: 603.5411983194696 usec\nrounds: 595"
          },
          {
            "name": "benchmarks/bench_value_from.py::test_bench_parse_value_from",
            "value": 1816.0297289937228,
            "unit": "iter/sec",
            "range": "stddev: 0.000015616313762264323",
            "extra": "mean: 550.6517784563517 usec\nrounds: 1476"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-warm]",
            "value": 38280.315365504306,
            "unit": "iter/sec",
            "range": "stddev: 0.0000023123151039761798",
            "extra": "mean: 26.123086773238395 usec\nrounds: 8067"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-cold]",
            "value": 813.6241351254718,
            "unit": "iter/sec",
            "range": "stddev: 0.00015053689528365908",
            "extra": "mean: 1.2290687515627674 msec\nrounds: 640"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-e2e]",
            "value": 49.82746841502029,
            "unit": "iter/sec",
            "range": "stddev: 0.0003881563968553993",
            "extra": "mean: 20.069251595743403 msec\nrounds: 47"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-rich-e2e]",
            "value": 19.31070044166701,
            "unit": "iter/sec",
            "range": "stddev: 0.0005371888628073935",
            "extra": "mean: 51.78476063158661 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-warm]",
            "value": 34028.138289001006,
            "unit": "iter/sec",
            "range": "stddev: 0.000002761282061996493",
            "extra": "mean: 29.38744375337255 usec\nrounds: 8845"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-cold]",
            "value": 785.5228057390467,
            "unit": "iter/sec",
            "range": "stddev: 0.0008203357751090716",
            "extra": "mean: 1.2730375142439891 msec\nrounds: 702"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-e2e]",
            "value": 50.87484364902834,
            "unit": "iter/sec",
            "range": "stddev: 0.00032104962718117967",
            "extra": "mean: 19.65608006382736 msec\nrounds: 47"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-rich-e2e]",
            "value": 19.36069571359247,
            "unit": "iter/sec",
            "range": "stddev: 0.00026799233770470816",
            "extra": "mean: 51.651036449993626 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-warm]",
            "value": 23622.884801987253,
            "unit": "iter/sec",
            "range": "stddev: 0.000004881568350264304",
            "extra": "mean: 42.33183238974589 usec\nrounds: 8305"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-cold]",
            "value": 779.5427407053687,
            "unit": "iter/sec",
            "range": "stddev: 0.0008348110138547561",
            "extra": "mean: 1.2828032996563483 msec\nrounds: 584"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-e2e]",
            "value": 50.09029232537994,
            "unit": "iter/sec",
            "range": "stddev: 0.000247521559330081",
            "extra": "mean: 19.963948173912254 msec\nrounds: 46"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-rich-e2e]",
            "value": 19.301444401781758,
            "unit": "iter/sec",
            "range": "stddev: 0.0005258088607926009",
            "extra": "mean: 51.809594099998435 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-warm]",
            "value": 31240.641899887953,
            "unit": "iter/sec",
            "range": "stddev: 0.0000026782057291183614",
            "extra": "mean: 32.0095855650004 usec\nrounds: 4406"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-cold]",
            "value": 767.5841409824532,
            "unit": "iter/sec",
            "range": "stddev: 0.0011550522281709144",
            "extra": "mean: 1.3027887714304143 msec\nrounds: 350"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-e2e]",
            "value": 49.815536671387534,
            "unit": "iter/sec",
            "range": "stddev: 0.0003012896591550096",
            "extra": "mean: 20.07405855318966 msec\nrounds: 47"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-rich-e2e]",
            "value": 19.261123297980287,
            "unit": "iter/sec",
            "range": "stddev: 0.0002549974971723812",
            "extra": "mean: 51.918051950005406 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-warm]",
            "value": 7394.405199597143,
            "unit": "iter/sec",
            "range": "stddev: 0.000020622649772756837",
            "extra": "mean: 135.23738191335272 usec\nrounds: 1537"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-rich-warm]",
            "value": 1307.431462090248,
            "unit": "iter/sec",
            "range": "stddev: 0.000051215767251305455",
            "extra": "mean: 764.8584487949037 usec\nrounds: 664"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-e2e]",
            "value": 47.548536158884716,
            "unit": "iter/sec",
            "range": "stddev: 0.0002596092711154354",
            "extra": "mean: 21.031141666664 msec\nrounds: 45"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-rich-e2e]",
            "value": 17.671429474591093,
            "unit": "iter/sec",
            "range": "stddev: 0.00037632866682786776",
            "extra": "mean: 56.588517722227984 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-cold]",
            "value": 230.96009728703154,
            "unit": "iter/sec",
            "range": "stddev: 0.00011448741423542503",
            "extra": "mean: 4.32975224615196 msec\nrounds: 195"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-warm]",
            "value": 9760.573964220675,
            "unit": "iter/sec",
            "range": "stddev: 0.000004584526526900741",
            "extra": "mean: 102.45299135744463 usec\nrounds: 4281"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-e2e]",
            "value": 13.375141970332637,
            "unit": "iter/sec",
            "range": "stddev: 0.007909244518957819",
            "extra": "mean: 74.76556153333529 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-cold]",
            "value": 222.5176867008894,
            "unit": "iter/sec",
            "range": "stddev: 0.0001209763403406685",
            "extra": "mean: 4.494024788888851 msec\nrounds: 180"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-warm]",
            "value": 5544.1159677517435,
            "unit": "iter/sec",
            "range": "stddev: 0.000009742525453504927",
            "extra": "mean: 180.37140741944495 usec\nrounds: 3019"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-e2e]",
            "value": 13.835661794009999,
            "unit": "iter/sec",
            "range": "stddev: 0.001740618949523599",
            "extra": "mean: 72.27699078572007 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-cold]",
            "value": 223.14621709513142,
            "unit": "iter/sec",
            "range": "stddev: 0.00005037770575116052",
            "extra": "mean: 4.4813665811492625 msec\nrounds: 191"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-warm]",
            "value": 4556.918589686525,
            "unit": "iter/sec",
            "range": "stddev: 0.000008740447506331773",
            "extra": "mean: 219.4465361446782 usec\nrounds: 2490"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-e2e]",
            "value": 14.04743738128507,
            "unit": "iter/sec",
            "range": "stddev: 0.00034884885964674855",
            "extra": "mean: 71.18736128571511 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-cold]",
            "value": 223.8844664360056,
            "unit": "iter/sec",
            "range": "stddev: 0.00006194189424917958",
            "extra": "mean: 4.466589468751003 msec\nrounds: 192"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-warm]",
            "value": 4155.941818936797,
            "unit": "iter/sec",
            "range": "stddev: 0.000008732115239603008",
            "extra": "mean: 240.6193454016705 usec\nrounds: 2044"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-e2e]",
            "value": 14.018899930415737,
            "unit": "iter/sec",
            "range": "stddev: 0.00032600823531838855",
            "extra": "mean: 71.33227321427528 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_help[cappa-warm]",
            "value": 168.38269241323871,
            "unit": "iter/sec",
            "range": "stddev: 0.00006239421473632448",
            "extra": "mean: 5.938852655627077 msec\nrounds: 151"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_help[cappa-e2e]",
            "value": 9.833015746263488,
            "unit": "iter/sec",
            "range": "stddev: 0.0004524775771154563",
            "extra": "mean: 101.69819979999488 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-warm]",
            "value": 8345.360155904968,
            "unit": "iter/sec",
            "range": "stddev: 0.000005389192447569426",
            "extra": "mean: 119.82706334039102 usec\nrounds: 1563"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-cold]",
            "value": 2262.3406510806103,
            "unit": "iter/sec",
            "range": "stddev: 0.000013455500133093438",
            "extra": "mean: 442.02008195465544 usec\nrounds: 1391"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-e2e]",
            "value": 27.21097624992037,
            "unit": "iter/sec",
            "range": "stddev: 0.0003344943256276102",
            "extra": "mean: 36.749875888886066 msec\nrounds: 27"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-rich-e2e]",
            "value": 21.34446778749954,
            "unit": "iter/sec",
            "range": "stddev: 0.0004746426124363169",
            "extra": "mean: 46.85054740908805 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-warm]",
            "value": 7486.238468484824,
            "unit": "iter/sec",
            "range": "stddev: 0.000005972187488471343",
            "extra": "mean: 133.57843250782724 usec\nrounds: 2867"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-cold]",
            "value": 2205.923186698456,
            "unit": "iter/sec",
            "range": "stddev: 0.000013809220213033035",
            "extra": "mean: 453.32494169784405 usec\nrounds: 1355"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-e2e]",
            "value": 27.092081705162677,
            "unit": "iter/sec",
            "range": "stddev: 0.00044100790779502154",
            "extra": "mean: 36.91115400000582 msec\nrounds: 26"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-rich-e2e]",
            "value": 21.459843676278005,
            "unit": "iter/sec",
            "range": "stddev: 0.0004919793010307347",
            "extra": "mean: 46.598661904765564 msec\nrounds: 21"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-warm]",
            "value": 6886.223870554773,
            "unit": "iter/sec",
            "range": "stddev: 0.000005981811249009836",
            "extra": "mean: 145.2174687895294 usec\nrounds: 2387"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-cold]",
            "value": 2136.430702208838,
            "unit": "iter/sec",
            "range": "stddev: 0.000015243673714904614",
            "extra": "mean: 468.0704124716558 usec\nrounds: 1331"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-e2e]",
            "value": 26.62029298574718,
            "unit": "iter/sec",
            "range": "stddev: 0.0004237181496087892",
            "extra": "mean: 37.56532659258904 msec\nrounds: 27"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-rich-e2e]",
            "value": 21.07813005172805,
            "unit": "iter/sec",
            "range": "stddev: 0.0004340262007375776",
            "extra": "mean: 47.442538666660184 msec\nrounds: 21"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-warm]",
            "value": 7150.303550954901,
            "unit": "iter/sec",
            "range": "stddev: 0.000005904350300905705",
            "extra": "mean: 139.8542023948694 usec\nrounds: 2505"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-cold]",
            "value": 2178.8963748485485,
            "unit": "iter/sec",
            "range": "stddev: 0.00001273411983422252",
            "extra": "mean: 458.9479387561551 usec\nrounds: 1045"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-e2e]",
            "value": 27.03360912904258,
            "unit": "iter/sec",
            "range": "stddev: 0.00037114077933505287",
            "extra": "mean: 36.99099129630036 msec\nrounds: 27"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-rich-e2e]",
            "value": 21.28425406218846,
            "unit": "iter/sec",
            "range": "stddev: 0.0003195594083532984",
            "extra": "mean: 46.983088863635714 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-warm]",
            "value": 5458.638700466924,
            "unit": "iter/sec",
            "range": "stddev: 0.00000972016110209359",
            "extra": "mean: 183.1958579552923 usec\nrounds: 528"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-rich-warm]",
            "value": 225.32448979780474,
            "unit": "iter/sec",
            "range": "stddev: 0.00009138775570575994",
            "extra": "mean: 4.438043999999074 msec\nrounds: 66"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-e2e]",
            "value": 24.8989238560605,
            "unit": "iter/sec",
            "range": "stddev: 0.0003419257292591574",
            "extra": "mean: 40.162378333334914 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-rich-e2e]",
            "value": 10.085463410101458,
            "unit": "iter/sec",
            "range": "stddev: 0.0006295935028496027",
            "extra": "mean: 99.1526079999868 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-warm]",
            "value": 126.2769917198993,
            "unit": "iter/sec",
            "range": "stddev: 0.00007738067285593211",
            "extra": "mean: 7.919099009090628 msec\nrounds: 110"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-cold]",
            "value": 97.43681400641762,
            "unit": "iter/sec",
            "range": "stddev: 0.002200004562361276",
            "extra": "mean: 10.263061351063218 msec\nrounds: 94"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-e2e]",
            "value": 12.65742020116527,
            "unit": "iter/sec",
            "range": "stddev: 0.0004252856912629681",
            "extra": "mean: 79.00504084615424 msec\nrounds: 13"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-warm]",
            "value": 111.67309426570277,
            "unit": "iter/sec",
            "range": "stddev: 0.00009191956796813597",
            "extra": "mean: 8.954708442310277 msec\nrounds: 104"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-cold]",
            "value": 88.9590528466484,
            "unit": "iter/sec",
            "range": "stddev: 0.00024954706751746696",
            "extra": "mean: 11.241126878046295 msec\nrounds: 82"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-e2e]",
            "value": 12.583799209375893,
            "unit": "iter/sec",
            "range": "stddev: 0.0003874723874849988",
            "extra": "mean: 79.46725653846443 msec\nrounds: 13"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-warm]",
            "value": 95.90081254154295,
            "unit": "iter/sec",
            "range": "stddev: 0.00007524106296298359",
            "extra": "mean: 10.42744032608497 msec\nrounds: 92"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-cold]",
            "value": 78.98362478276312,
            "unit": "iter/sec",
            "range": "stddev: 0.0002444247765819849",
            "extra": "mean: 12.660852205129913 msec\nrounds: 78"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-e2e]",
            "value": 12.25796755043409,
            "unit": "iter/sec",
            "range": "stddev: 0.0017978819783439786",
            "extra": "mean: 81.57959269231277 msec\nrounds: 13"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-warm]",
            "value": 107.86645820295256,
            "unit": "iter/sec",
            "range": "stddev: 0.00007198982045335238",
            "extra": "mean: 9.270722490196935 msec\nrounds: 102"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-cold]",
            "value": 85.4448541778747,
            "unit": "iter/sec",
            "range": "stddev: 0.00021721114464353777",
            "extra": "mean: 11.703454931507652 msec\nrounds: 73"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-e2e]",
            "value": 12.510445415961716,
            "unit": "iter/sec",
            "range": "stddev: 0.0004110339873347658",
            "extra": "mean: 79.9332051538412 msec\nrounds: 13"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_help[cyclopts-warm]",
            "value": 126.89149395538287,
            "unit": "iter/sec",
            "range": "stddev: 0.0003772067248862868",
            "extra": "mean: 7.880748888902013 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_help[cyclopts-e2e]",
            "value": 6.099882182692352,
            "unit": "iter/sec",
            "range": "stddev: 0.0011095115044955203",
            "extra": "mean: 163.93759257143918 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-warm]",
            "value": 7432.115061344709,
            "unit": "iter/sec",
            "range": "stddev: 0.000025117404510432105",
            "extra": "mean: 134.55119999434828 usec\nrounds: 5"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-cold]",
            "value": 200.8715949643482,
            "unit": "iter/sec",
            "range": "stddev: 0.0016962595504501213",
            "extra": "mean: 4.978304673577594 msec\nrounds: 193"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-e2e]",
            "value": 7.098124118227781,
            "unit": "iter/sec",
            "range": "stddev: 0.001051339864387767",
            "extra": "mean: 140.88229274999975 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-warm]",
            "value": 7805.253497427232,
            "unit": "iter/sec",
            "range": "stddev: 0.0000058870227917028695",
            "extra": "mean: 128.1188369256194 usec\nrounds: 1067"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-cold]",
            "value": 206.3553047400799,
            "unit": "iter/sec",
            "range": "stddev: 0.00007202932301009289",
            "extra": "mean: 4.84601062841382 msec\nrounds: 183"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-e2e]",
            "value": 7.1293124994090356,
            "unit": "iter/sec",
            "range": "stddev: 0.0006269756776845399",
            "extra": "mean: 140.26597937499474 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-warm]",
            "value": 7086.11795398427,
            "unit": "iter/sec",
            "range": "stddev: 0.000006887517289618049",
            "extra": "mean: 141.1209926921603 usec\nrounds: 821"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-cold]",
            "value": 189.37080623340975,
            "unit": "iter/sec",
            "range": "stddev: 0.0017536602064286036",
            "extra": "mean: 5.280644994284103 msec\nrounds: 175"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-e2e]",
            "value": 7.118497238535638,
            "unit": "iter/sec",
            "range": "stddev: 0.0007010645292737244",
            "extra": "mean: 140.4790879999993 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-warm]",
            "value": 7528.875210436994,
            "unit": "iter/sec",
            "range": "stddev: 0.000006482732896508318",
            "extra": "mean: 132.8219650411708 usec\nrounds: 944"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-cold]",
            "value": 196.2052515651131,
            "unit": "iter/sec",
            "range": "stddev: 0.0017331480176242659",
            "extra": "mean: 5.0967035388863575 msec\nrounds: 180"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-e2e]",
            "value": 7.110557498905353,
            "unit": "iter/sec",
            "range": "stddev: 0.0009629573017085772",
            "extra": "mean: 140.63594875000263 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_help[typer-warm]",
            "value": 211.46215180636653,
            "unit": "iter/sec",
            "range": "stddev: 0.00006266622358328829",
            "extra": "mean: 4.7289786444417174 msec\nrounds: 45"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_help[typer-e2e]",
            "value": 7.279257865539108,
            "unit": "iter/sec",
            "range": "stddev: 0.0007761648503191147",
            "extra": "mean: 137.3766417499951 msec\nrounds: 8"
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
          "id": "f82c43f7707339c89147602489fd9c7d1b819e3e",
          "message": "Merge pull request #307 from DanCardin/dc/default-registry\n\nchore: Apply default registry to Command methods, just in case.",
          "timestamp": "2026-12-30T11:00:12-05:00",
          "tree_id": "fa29085547a251297fa452fa5967f458b9094087",
          "url": "https://github.com/DanCardin/cappa/commit/f82c43f7707339c89147602489fd9c7d1b819e3e"
        },
        "date": 1798646514013,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_arg_propagation.py::test_bench_parse_no_sub",
            "value": 1943.2280741858967,
            "unit": "iter/sec",
            "range": "stddev: 0.00008446142755757093",
            "extra": "mean: 514.6076331873414 usec\nrounds: 458"
          },
          {
            "name": "benchmarks/bench_arg_propagation.py::test_bench_parse_with_sub",
            "value": 1744.2983248521416,
            "unit": "iter/sec",
            "range": "stddev: 0.00007279940544168608",
            "extra": "mean: 573.2964285709365 usec\nrounds: 1148"
          },
          {
            "name": "benchmarks/bench_attr_docstring.py::test_bench_parse",
            "value": 1285.168979082941,
            "unit": "iter/sec",
            "range": "stddev: 0.00009652678504567684",
            "extra": "mean: 778.1077945980076 usec\nrounds: 555"
          },
          {
            "name": "benchmarks/bench_attr_docstring.py::test_bench_help",
            "value": 155.63357807095386,
            "unit": "iter/sec",
            "range": "stddev: 0.0005574589502716791",
            "extra": "mean: 6.425348645162528 msec\nrounds: 31"
          },
          {
            "name": "benchmarks/bench_destructured.py::test_bench_parse_defaults",
            "value": 1263.6645994906223,
            "unit": "iter/sec",
            "range": "stddev: 0.00006915989400726318",
            "extra": "mean: 791.3492238392178 usec\nrounds: 344"
          },
          {
            "name": "benchmarks/bench_destructured.py::test_bench_parse_full",
            "value": 1075.6813851631678,
            "unit": "iter/sec",
            "range": "stddev: 0.00004383964196698619",
            "extra": "mean: 929.6433068313365 usec\nrounds: 805"
          },
          {
            "name": "benchmarks/bench_docstring.py::test_bench_parse",
            "value": 1323.3790285870116,
            "unit": "iter/sec",
            "range": "stddev: 0.00008993167621348406",
            "extra": "mean: 755.6414136830568 usec\nrounds: 307"
          },
          {
            "name": "benchmarks/bench_docstring.py::test_bench_help",
            "value": 153.2666631795747,
            "unit": "iter/sec",
            "range": "stddev: 0.0017206298953144792",
            "extra": "mean: 6.524576051012158 msec\nrounds: 98"
          },
          {
            "name": "benchmarks/bench_explicit_parsers.py::test_bench_parse",
            "value": 1724.0266463128742,
            "unit": "iter/sec",
            "range": "stddev: 0.000021345240510215547",
            "extra": "mean: 580.0374385968286 usec\nrounds: 456"
          },
          {
            "name": "benchmarks/bench_explicit_parsers.py::test_bench_parse_argparse",
            "value": 1929.5513419052786,
            "unit": "iter/sec",
            "range": "stddev: 0.00006338658815376639",
            "extra": "mean: 518.2551913920981 usec\nrounds: 1092"
          },
          {
            "name": "benchmarks/bench_function_command.py::test_bench_invoke",
            "value": 1839.0551184395908,
            "unit": "iter/sec",
            "range": "stddev: 0.00006163881740983881",
            "extra": "mean: 543.7574926239754 usec\nrounds: 678"
          },
          {
            "name": "benchmarks/bench_function_command.py::test_bench_invoke_argparse",
            "value": 1989.169253354866,
            "unit": "iter/sec",
            "range": "stddev: 0.00007487177894584314",
            "extra": "mean: 502.72242963409656 usec\nrounds: 1073"
          },
          {
            "name": "benchmarks/bench_many_options.py::test_bench_parse",
            "value": 1216.000099755222,
            "unit": "iter/sec",
            "range": "stddev: 0.000049761886974673274",
            "extra": "mean: 822.368353589196 usec\nrounds: 543"
          },
          {
            "name": "benchmarks/bench_many_options.py::test_bench_parse_argparse",
            "value": 1307.410662507043,
            "unit": "iter/sec",
            "range": "stddev: 0.00008106449223201816",
            "extra": "mean: 764.8706169203457 usec\nrounds: 1052"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_parse",
            "value": 3730.206308577815,
            "unit": "iter/sec",
            "range": "stddev: 0.000017836663566171076",
            "extra": "mean: 268.0816869834906 usec\nrounds: 968"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_invoke",
            "value": 3193.9740878016914,
            "unit": "iter/sec",
            "range": "stddev: 0.000029901205333856337",
            "extra": "mean: 313.0895782214274 usec\nrounds: 2103"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_parse_argparse",
            "value": 4324.254524423217,
            "unit": "iter/sec",
            "range": "stddev: 0.00003527863458082029",
            "extra": "mean: 231.25373271902475 usec\nrounds: 2387"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_shallow",
            "value": 2177.776879433264,
            "unit": "iter/sec",
            "range": "stddev: 0.000020364980882308767",
            "extra": "mean: 459.18386288508856 usec\nrounds: 423"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_deep",
            "value": 1778.4827498510062,
            "unit": "iter/sec",
            "range": "stddev: 0.00009437791556100053",
            "extra": "mean: 562.2770308476569 usec\nrounds: 1329"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_argparse_deep",
            "value": 1198.222950001004,
            "unit": "iter/sec",
            "range": "stddev: 0.0008726254404981195",
            "extra": "mean: 834.56922603524 usec\nrounds: 845"
          },
          {
            "name": "benchmarks/bench_value_from.py::test_bench_parse_explicit",
            "value": 2184.1588734279976,
            "unit": "iter/sec",
            "range": "stddev: 0.00004918602852108342",
            "extra": "mean: 457.8421524943917 usec\nrounds: 741"
          },
          {
            "name": "benchmarks/bench_value_from.py::test_bench_parse_value_from",
            "value": 2448.7903379153613,
            "unit": "iter/sec",
            "range": "stddev: 0.000016084737194110634",
            "extra": "mean: 408.3648912349488 usec\nrounds: 1563"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-warm]",
            "value": 44711.75922993306,
            "unit": "iter/sec",
            "range": "stddev: 0.000014849471358721692",
            "extra": "mean: 22.365480965699348 usec\nrounds: 9273"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-cold]",
            "value": 855.3911528984537,
            "unit": "iter/sec",
            "range": "stddev: 0.0013203406380592289",
            "extra": "mean: 1.1690558133685924 msec\nrounds: 718"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-e2e]",
            "value": 43.66685566662345,
            "unit": "iter/sec",
            "range": "stddev: 0.006407290993657012",
            "extra": "mean: 22.90066423913241 msec\nrounds: 46"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-rich-e2e]",
            "value": 19.228214022990343,
            "unit": "iter/sec",
            "range": "stddev: 0.0013590720181872492",
            "extra": "mean: 52.00691019999795 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-warm]",
            "value": 48045.15537174212,
            "unit": "iter/sec",
            "range": "stddev: 0.0000026852748837959683",
            "extra": "mean: 20.813753067560118 usec\nrounds: 8395"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-cold]",
            "value": 864.2088438935516,
            "unit": "iter/sec",
            "range": "stddev: 0.0012327604711489736",
            "extra": "mean: 1.1571277094257257 msec\nrounds: 647"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-e2e]",
            "value": 48.97017212432262,
            "unit": "iter/sec",
            "range": "stddev: 0.0005707274968745459",
            "extra": "mean: 20.420593937494402 msec\nrounds: 48"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-rich-e2e]",
            "value": 19.04636641344882,
            "unit": "iter/sec",
            "range": "stddev: 0.0010604021500220753",
            "extra": "mean: 52.503452799999195 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-warm]",
            "value": 30222.129830333623,
            "unit": "iter/sec",
            "range": "stddev: 0.0000035069080712780923",
            "extra": "mean: 33.08833644795976 usec\nrounds: 6955"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-cold]",
            "value": 867.8679284436066,
            "unit": "iter/sec",
            "range": "stddev: 0.00021202911187329267",
            "extra": "mean: 1.1522490545230226 msec\nrounds: 697"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-e2e]",
            "value": 48.08924750364416,
            "unit": "iter/sec",
            "range": "stddev: 0.0005033912872967771",
            "extra": "mean: 20.794669326531277 msec\nrounds: 49"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-rich-e2e]",
            "value": 19.23229202145894,
            "unit": "iter/sec",
            "range": "stddev: 0.0010337901061387",
            "extra": "mean: 51.995882700003904 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-warm]",
            "value": 41704.26005764761,
            "unit": "iter/sec",
            "range": "stddev: 0.0000022626387979725194",
            "extra": "mean: 23.97836572613216 usec\nrounds: 4178"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-cold]",
            "value": 833.3113465610047,
            "unit": "iter/sec",
            "range": "stddev: 0.00120242414447779",
            "extra": "mean: 1.2000316617875217 msec\nrounds: 683"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-e2e]",
            "value": 47.66484139538379,
            "unit": "iter/sec",
            "range": "stddev: 0.0004072961570795759",
            "extra": "mean: 20.979824346941964 msec\nrounds: 49"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-rich-e2e]",
            "value": 19.375110588541265,
            "unit": "iter/sec",
            "range": "stddev: 0.0008904642941603032",
            "extra": "mean: 51.61260863158196 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-warm]",
            "value": 8671.738874237435,
            "unit": "iter/sec",
            "range": "stddev: 0.00002549926844073347",
            "extra": "mean: 115.3171254926581 usec\nrounds: 1514"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-rich-warm]",
            "value": 1487.91305118623,
            "unit": "iter/sec",
            "range": "stddev: 0.0012035518661858177",
            "extra": "mean: 672.0822827669641 usec\nrounds: 824"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-e2e]",
            "value": 48.04751953842619,
            "unit": "iter/sec",
            "range": "stddev: 0.0010067837687159728",
            "extra": "mean: 20.81272893182855 msec\nrounds: 44"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-rich-e2e]",
            "value": 18.223328837507662,
            "unit": "iter/sec",
            "range": "stddev: 0.0014019886026795218",
            "extra": "mean: 54.874716300008686 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-cold]",
            "value": 294.69521862226895,
            "unit": "iter/sec",
            "range": "stddev: 0.00005411233474101682",
            "extra": "mean: 3.393336358408205 msec\nrounds: 226"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-warm]",
            "value": 12015.87478645064,
            "unit": "iter/sec",
            "range": "stddev: 0.0000053984053088953655",
            "extra": "mean: 83.22323740653668 usec\nrounds: 5737"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-e2e]",
            "value": 14.894557524906409,
            "unit": "iter/sec",
            "range": "stddev: 0.0009537601826849107",
            "extra": "mean: 67.13861746666984 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-cold]",
            "value": 289.2171645329088,
            "unit": "iter/sec",
            "range": "stddev: 0.000050259705526921215",
            "extra": "mean: 3.4576094458813293 msec\nrounds: 231"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-warm]",
            "value": 6729.647486050958,
            "unit": "iter/sec",
            "range": "stddev: 0.000007921242804670174",
            "extra": "mean: 148.59619349643123 usec\nrounds: 3628"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-e2e]",
            "value": 14.793461535201592,
            "unit": "iter/sec",
            "range": "stddev: 0.0010513275623393191",
            "extra": "mean: 67.59743131250673 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-cold]",
            "value": 277.0911480733509,
            "unit": "iter/sec",
            "range": "stddev: 0.00024291505141540266",
            "extra": "mean: 3.6089207719305505 msec\nrounds: 228"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-warm]",
            "value": 5384.05415648144,
            "unit": "iter/sec",
            "range": "stddev: 0.00000888490431842325",
            "extra": "mean: 185.73364437580526 usec\nrounds: 3290"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-e2e]",
            "value": 14.530456803249267,
            "unit": "iter/sec",
            "range": "stddev: 0.0069870186262992314",
            "extra": "mean: 68.82096093333985 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-cold]",
            "value": 282.63049155751276,
            "unit": "iter/sec",
            "range": "stddev: 0.0001136416573440598",
            "extra": "mean: 3.538188659295839 msec\nrounds: 226"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-warm]",
            "value": 5063.968808657933,
            "unit": "iter/sec",
            "range": "stddev: 0.000010132977387855865",
            "extra": "mean: 197.473570194644 usec\nrounds: 3127"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-e2e]",
            "value": 15.413886532995873,
            "unit": "iter/sec",
            "range": "stddev: 0.0016015739333332694",
            "extra": "mean: 64.87656424999244 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_help[cappa-warm]",
            "value": 202.1205875286831,
            "unit": "iter/sec",
            "range": "stddev: 0.00012144957911253726",
            "extra": "mean: 4.947541525714639 msec\nrounds: 175"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_help[cappa-e2e]",
            "value": 10.292648709956913,
            "unit": "iter/sec",
            "range": "stddev: 0.002062288094156609",
            "extra": "mean: 97.15672109091015 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-warm]",
            "value": 10150.74570550803,
            "unit": "iter/sec",
            "range": "stddev: 0.000004675844837197694",
            "extra": "mean: 98.51492974130726 usec\nrounds: 1893"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-cold]",
            "value": 2588.993806212182,
            "unit": "iter/sec",
            "range": "stddev: 0.00001872906439971145",
            "extra": "mean: 386.25044123340194 usec\nrounds: 1591"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-e2e]",
            "value": 27.8595932106164,
            "unit": "iter/sec",
            "range": "stddev: 0.001231245542716041",
            "extra": "mean: 35.894278586197444 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-rich-e2e]",
            "value": 21.543281147085867,
            "unit": "iter/sec",
            "range": "stddev: 0.000793021475580149",
            "extra": "mean: 46.418184545452526 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-warm]",
            "value": 9191.63692980343,
            "unit": "iter/sec",
            "range": "stddev: 0.000006319268834902256",
            "extra": "mean: 108.79454961472089 usec\nrounds: 1945"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-cold]",
            "value": 2524.4923118557826,
            "unit": "iter/sec",
            "range": "stddev: 0.00001388706405661858",
            "extra": "mean: 396.11924952343736 usec\nrounds: 1579"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-e2e]",
            "value": 28.810045689554418,
            "unit": "iter/sec",
            "range": "stddev: 0.001691507646682944",
            "extra": "mean: 34.710115033332535 msec\nrounds: 30"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-rich-e2e]",
            "value": 23.09312688011287,
            "unit": "iter/sec",
            "range": "stddev: 0.0023406991465611785",
            "extra": "mean: 43.302927541664836 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-warm]",
            "value": 8581.975264435248,
            "unit": "iter/sec",
            "range": "stddev: 0.000006215754881470121",
            "extra": "mean: 116.52329087268777 usec\nrounds: 2630"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-cold]",
            "value": 2505.6933088524625,
            "unit": "iter/sec",
            "range": "stddev: 0.00001577221074909808",
            "extra": "mean: 399.09114035107996 usec\nrounds: 1596"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-e2e]",
            "value": 29.485963391183745,
            "unit": "iter/sec",
            "range": "stddev: 0.00269046370488007",
            "extra": "mean: 33.91444216128269 msec\nrounds: 31"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-rich-e2e]",
            "value": 23.32352773679139,
            "unit": "iter/sec",
            "range": "stddev: 0.0006497363693878324",
            "extra": "mean: 42.87516070832472 msec\nrounds: 24"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-warm]",
            "value": 8770.789378486008,
            "unit": "iter/sec",
            "range": "stddev: 0.000006389494656340451",
            "extra": "mean: 114.01482316436807 usec\nrounds: 2737"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-cold]",
            "value": 2546.1186588473706,
            "unit": "iter/sec",
            "range": "stddev: 0.000021411864666867883",
            "extra": "mean: 392.75467249931734 usec\nrounds: 1200"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-e2e]",
            "value": 27.55112080300466,
            "unit": "iter/sec",
            "range": "stddev: 0.001166091778022693",
            "extra": "mean: 36.29616403449337 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-rich-e2e]",
            "value": 21.427457186882403,
            "unit": "iter/sec",
            "range": "stddev: 0.0014271456219578248",
            "extra": "mean: 46.669093363639355 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-warm]",
            "value": 6235.6425770269425,
            "unit": "iter/sec",
            "range": "stddev: 0.000009222653882549507",
            "extra": "mean: 160.36839630355857 usec\nrounds: 487"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-rich-warm]",
            "value": 265.2620767427942,
            "unit": "iter/sec",
            "range": "stddev: 0.00011138599008735472",
            "extra": "mean: 3.7698566349144174 msec\nrounds: 63"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-e2e]",
            "value": 25.449727518573013,
            "unit": "iter/sec",
            "range": "stddev: 0.0016706088503254271",
            "extra": "mean: 39.293151538467654 msec\nrounds: 26"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-rich-e2e]",
            "value": 10.368349803112736,
            "unit": "iter/sec",
            "range": "stddev: 0.0027614159668292765",
            "extra": "mean: 96.44736327277315 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-warm]",
            "value": 146.28583626299928,
            "unit": "iter/sec",
            "range": "stddev: 0.00011641522935058154",
            "extra": "mean: 6.835931800001163 msec\nrounds: 125"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-cold]",
            "value": 108.89379066698189,
            "unit": "iter/sec",
            "range": "stddev: 0.0012186568527168791",
            "extra": "mean: 9.183260072727121 msec\nrounds: 110"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-e2e]",
            "value": 12.92438900276851,
            "unit": "iter/sec",
            "range": "stddev: 0.0013914431493839876",
            "extra": "mean: 77.37309669229174 msec\nrounds: 13"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-warm]",
            "value": 129.09942485032747,
            "unit": "iter/sec",
            "range": "stddev: 0.00018800177637360205",
            "extra": "mean: 7.745967893810206 msec\nrounds: 113"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-cold]",
            "value": 98.94391067596584,
            "unit": "iter/sec",
            "range": "stddev: 0.002520854480494687",
            "extra": "mean: 10.106736161611074 msec\nrounds: 99"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-e2e]",
            "value": 13.024847062546383,
            "unit": "iter/sec",
            "range": "stddev: 0.001578420165554714",
            "extra": "mean: 76.77633335715329 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-warm]",
            "value": 112.28867051642845,
            "unit": "iter/sec",
            "range": "stddev: 0.00018417827371103524",
            "extra": "mean: 8.905617952380107 msec\nrounds: 105"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-cold]",
            "value": 90.88692083489741,
            "unit": "iter/sec",
            "range": "stddev: 0.0004666227662739315",
            "extra": "mean: 11.002683233339718 msec\nrounds: 90"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-e2e]",
            "value": 12.977005236138236,
            "unit": "iter/sec",
            "range": "stddev: 0.003339505909248676",
            "extra": "mean: 77.05938171429645 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-warm]",
            "value": 124.86702912764011,
            "unit": "iter/sec",
            "range": "stddev: 0.00047169687964914093",
            "extra": "mean: 8.008519198272841 msec\nrounds: 116"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-cold]",
            "value": 94.34292773565313,
            "unit": "iter/sec",
            "range": "stddev: 0.0012002685671687926",
            "extra": "mean: 10.599628652631795 msec\nrounds: 95"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-e2e]",
            "value": 13.40944267360195,
            "unit": "iter/sec",
            "range": "stddev: 0.0018742063555543223",
            "extra": "mean: 74.57431485714291 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_help[cyclopts-warm]",
            "value": 146.37368315042139,
            "unit": "iter/sec",
            "range": "stddev: 0.00015495103242067177",
            "extra": "mean: 6.831829181836921 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_help[cyclopts-e2e]",
            "value": 6.5766517708126635,
            "unit": "iter/sec",
            "range": "stddev: 0.0023000464792988294",
            "extra": "mean: 152.0530560000187 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-warm]",
            "value": 8524.073687935237,
            "unit": "iter/sec",
            "range": "stddev: 0.000029345497365736325",
            "extra": "mean: 117.31480001344607 usec\nrounds: 5"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-cold]",
            "value": 233.18237228198961,
            "unit": "iter/sec",
            "range": "stddev: 0.002648962332314695",
            "extra": "mean: 4.288488834785035 msec\nrounds: 230"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-e2e]",
            "value": 6.980944793022698,
            "unit": "iter/sec",
            "range": "stddev: 0.014242047777404194",
            "extra": "mean: 143.24708612500103 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-warm]",
            "value": 9429.526497741077,
            "unit": "iter/sec",
            "range": "stddev: 0.000005372037809204753",
            "extra": "mean: 106.04986371686411 usec\nrounds: 1130"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-cold]",
            "value": 248.31704673564346,
            "unit": "iter/sec",
            "range": "stddev: 0.00006960204887488153",
            "extra": "mean: 4.02710974999873 msec\nrounds: 216"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-e2e]",
            "value": 7.58184915358447,
            "unit": "iter/sec",
            "range": "stddev: 0.0027087538055963855",
            "extra": "mean: 131.89394562502343 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-warm]",
            "value": 8406.419913615076,
            "unit": "iter/sec",
            "range": "stddev: 0.00000598176886283019",
            "extra": "mean: 118.95670336196213 usec\nrounds: 863"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-cold]",
            "value": 213.10109122634452,
            "unit": "iter/sec",
            "range": "stddev: 0.0019904687022308932",
            "extra": "mean: 4.692608537315531 msec\nrounds: 201"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-e2e]",
            "value": 7.08870827882226,
            "unit": "iter/sec",
            "range": "stddev: 0.004176163522048825",
            "extra": "mean: 141.06942487498486 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-warm]",
            "value": 8704.950346867476,
            "unit": "iter/sec",
            "range": "stddev: 0.0000050223020810899824",
            "extra": "mean: 114.87716301102803 usec\nrounds: 1049"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-cold]",
            "value": 225.41185854070636,
            "unit": "iter/sec",
            "range": "stddev: 0.0022154919165343007",
            "extra": "mean: 4.436323831735824 msec\nrounds: 208"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-e2e]",
            "value": 7.536805615739903,
            "unit": "iter/sec",
            "range": "stddev: 0.003942981136821872",
            "extra": "mean: 132.68220662499175 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_help[typer-warm]",
            "value": 245.43163202065602,
            "unit": "iter/sec",
            "range": "stddev: 0.00021123890879653806",
            "extra": "mean: 4.074454428579271 msec\nrounds: 49"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_help[typer-e2e]",
            "value": 7.423490941254607,
            "unit": "iter/sec",
            "range": "stddev: 0.009588903750446551",
            "extra": "mean: 134.70751266667472 msec\nrounds: 9"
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
          "id": "113c2d12966a81f23fe9a0b2f623d97c76f40226",
          "message": "Merge pull request #305 from youssef061204/fix/explicit-empty-value\n\nfix: Use an explicit empty option value instead of consuming the next argument.",
          "timestamp": "2026-12-30T11:36:44-05:00",
          "tree_id": "3cdcbad268527d500ca234d0552d1017b9253a96",
          "url": "https://github.com/DanCardin/cappa/commit/113c2d12966a81f23fe9a0b2f623d97c76f40226"
        },
        "date": 1798648702373,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_arg_propagation.py::test_bench_parse_no_sub",
            "value": 2143.317612076606,
            "unit": "iter/sec",
            "range": "stddev: 0.000026681930055005437",
            "extra": "mean: 466.566408247411 usec\nrounds: 485"
          },
          {
            "name": "benchmarks/bench_arg_propagation.py::test_bench_parse_with_sub",
            "value": 1853.5816765350087,
            "unit": "iter/sec",
            "range": "stddev: 0.00004606543714069783",
            "extra": "mean: 539.4960538611651 usec\nrounds: 1541"
          },
          {
            "name": "benchmarks/bench_attr_docstring.py::test_bench_parse",
            "value": 1370.9115579331528,
            "unit": "iter/sec",
            "range": "stddev: 0.000037998296925881605",
            "extra": "mean: 729.4416581530937 usec\nrounds: 509"
          },
          {
            "name": "benchmarks/bench_attr_docstring.py::test_bench_help",
            "value": 170.33781224588802,
            "unit": "iter/sec",
            "range": "stddev: 0.00013581870145634424",
            "extra": "mean: 5.870687117646365 msec\nrounds: 34"
          },
          {
            "name": "benchmarks/bench_destructured.py::test_bench_parse_defaults",
            "value": 1324.2419707904123,
            "unit": "iter/sec",
            "range": "stddev: 0.00005346155950479135",
            "extra": "mean: 755.148999999691 usec\nrounds: 339"
          },
          {
            "name": "benchmarks/bench_destructured.py::test_bench_parse_full",
            "value": 1079.026759754092,
            "unit": "iter/sec",
            "range": "stddev: 0.00005969669848529499",
            "extra": "mean: 926.7610751636022 usec\nrounds: 918"
          },
          {
            "name": "benchmarks/bench_docstring.py::test_bench_parse",
            "value": 1329.7723583846166,
            "unit": "iter/sec",
            "range": "stddev: 0.00005780964640038621",
            "extra": "mean: 752.0084123381703 usec\nrounds: 308"
          },
          {
            "name": "benchmarks/bench_docstring.py::test_bench_help",
            "value": 158.79906500257044,
            "unit": "iter/sec",
            "range": "stddev: 0.0013609080344084005",
            "extra": "mean: 6.2972662967745645 msec\nrounds: 155"
          },
          {
            "name": "benchmarks/bench_explicit_parsers.py::test_bench_parse",
            "value": 1779.8316111495901,
            "unit": "iter/sec",
            "range": "stddev: 0.00003742265545812989",
            "extra": "mean: 561.8509041729525 usec\nrounds: 647"
          },
          {
            "name": "benchmarks/bench_explicit_parsers.py::test_bench_parse_argparse",
            "value": 1965.2208298149983,
            "unit": "iter/sec",
            "range": "stddev: 0.00004486174878752656",
            "extra": "mean: 508.8486671974354 usec\nrounds: 1256"
          },
          {
            "name": "benchmarks/bench_function_command.py::test_bench_invoke",
            "value": 1876.800385638013,
            "unit": "iter/sec",
            "range": "stddev: 0.000044959196785879646",
            "extra": "mean: 532.8217148996657 usec\nrounds: 698"
          },
          {
            "name": "benchmarks/bench_function_command.py::test_bench_invoke_argparse",
            "value": 2102.681742081753,
            "unit": "iter/sec",
            "range": "stddev: 0.000040595325408252624",
            "extra": "mean: 475.5831469816034 usec\nrounds: 1524"
          },
          {
            "name": "benchmarks/bench_many_options.py::test_bench_parse",
            "value": 1176.1794869319726,
            "unit": "iter/sec",
            "range": "stddev: 0.0007981897691348993",
            "extra": "mean: 850.2103727454631 usec\nrounds: 499"
          },
          {
            "name": "benchmarks/bench_many_options.py::test_bench_parse_argparse",
            "value": 1334.692772763919,
            "unit": "iter/sec",
            "range": "stddev: 0.0000801296572977376",
            "extra": "mean: 749.2360941830622 usec\nrounds: 1083"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_parse",
            "value": 3731.0103057657698,
            "unit": "iter/sec",
            "range": "stddev: 0.000027989163632387082",
            "extra": "mean: 268.0239179330692 usec\nrounds: 1316"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_invoke",
            "value": 3298.4620186424845,
            "unit": "iter/sec",
            "range": "stddev: 0.000011837255028210727",
            "extra": "mean: 303.1715976561586 usec\nrounds: 2048"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_parse_argparse",
            "value": 4532.615986249218,
            "unit": "iter/sec",
            "range": "stddev: 0.00002733303797887507",
            "extra": "mean: 220.62314633177414 usec\nrounds: 2508"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_shallow",
            "value": 2307.9681970671113,
            "unit": "iter/sec",
            "range": "stddev: 0.000023426181653546045",
            "extra": "mean: 433.2815336323813 usec\nrounds: 446"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_deep",
            "value": 1865.1637318883945,
            "unit": "iter/sec",
            "range": "stddev: 0.000027117286900462932",
            "extra": "mean: 536.1459602195592 usec\nrounds: 1458"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_argparse_deep",
            "value": 1281.5373496760274,
            "unit": "iter/sec",
            "range": "stddev: 0.00006645901552493315",
            "extra": "mean: 780.3128018491228 usec\nrounds: 757"
          },
          {
            "name": "benchmarks/bench_value_from.py::test_bench_parse_explicit",
            "value": 2280.1400933737523,
            "unit": "iter/sec",
            "range": "stddev: 0.000017839904718236955",
            "extra": "mean: 438.5695435583412 usec\nrounds: 815"
          },
          {
            "name": "benchmarks/bench_value_from.py::test_bench_parse_value_from",
            "value": 2501.1245923693714,
            "unit": "iter/sec",
            "range": "stddev: 0.000024546836204950777",
            "extra": "mean: 399.8201461258184 usec\nrounds: 1923"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-warm]",
            "value": 53564.136683813296,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015360181973467537",
            "extra": "mean: 18.66920783028681 usec\nrounds: 8863"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-cold]",
            "value": 872.5762596868772,
            "unit": "iter/sec",
            "range": "stddev: 0.0008436031043371152",
            "extra": "mean: 1.146031637806475 msec\nrounds: 693"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-e2e]",
            "value": 51.90148304425441,
            "unit": "iter/sec",
            "range": "stddev: 0.00042052205223662534",
            "extra": "mean: 19.26727217307718 msec\nrounds: 52"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-rich-e2e]",
            "value": 21.09702442226106,
            "unit": "iter/sec",
            "range": "stddev: 0.0010572923999357473",
            "extra": "mean: 47.40004940909224 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-warm]",
            "value": 47235.242538907885,
            "unit": "iter/sec",
            "range": "stddev: 0.0000021806233377665095",
            "extra": "mean: 21.17063332905077 usec\nrounds: 7549"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-cold]",
            "value": 875.4222110019128,
            "unit": "iter/sec",
            "range": "stddev: 0.0008985667163592938",
            "extra": "mean: 1.1423059495549115 msec\nrounds: 674"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-e2e]",
            "value": 52.890959217805786,
            "unit": "iter/sec",
            "range": "stddev: 0.00042853692443623425",
            "extra": "mean: 18.90682292000008 msec\nrounds: 50"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-rich-e2e]",
            "value": 21.85702016063129,
            "unit": "iter/sec",
            "range": "stddev: 0.0009090964225051901",
            "extra": "mean: 45.75189081818174 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-warm]",
            "value": 28887.786903741293,
            "unit": "iter/sec",
            "range": "stddev: 0.000004890394709213742",
            "extra": "mean: 34.616705091745494 usec\nrounds: 7365"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-cold]",
            "value": 869.0542581027155,
            "unit": "iter/sec",
            "range": "stddev: 0.0009597665805858397",
            "extra": "mean: 1.1506761409617392 msec\nrounds: 603"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-e2e]",
            "value": 51.76477632543425,
            "unit": "iter/sec",
            "range": "stddev: 0.0004577116247216577",
            "extra": "mean: 19.318155529412714 msec\nrounds: 51"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-rich-e2e]",
            "value": 21.978623985927083,
            "unit": "iter/sec",
            "range": "stddev: 0.0008543096278827124",
            "extra": "mean: 45.49875372727156 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-warm]",
            "value": 40619.12304532522,
            "unit": "iter/sec",
            "range": "stddev: 0.0000019888413682495855",
            "extra": "mean: 24.618946078282903 usec\nrounds: 4692"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-cold]",
            "value": 912.1653150374322,
            "unit": "iter/sec",
            "range": "stddev: 0.00012604491773085926",
            "extra": "mean: 1.0962925069771627 msec\nrounds: 645"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-e2e]",
            "value": 52.979885774994024,
            "unit": "iter/sec",
            "range": "stddev: 0.00036869964015153226",
            "extra": "mean: 18.875087882352325 msec\nrounds: 51"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-rich-e2e]",
            "value": 21.837609985396316,
            "unit": "iter/sec",
            "range": "stddev: 0.001054011836260924",
            "extra": "mean: 45.792556999998624 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-warm]",
            "value": 8673.85842158338,
            "unit": "iter/sec",
            "range": "stddev: 0.00003140309038307881",
            "extra": "mean: 115.2889465559727 usec\nrounds: 1684"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-rich-warm]",
            "value": 1527.3676289917166,
            "unit": "iter/sec",
            "range": "stddev: 0.0008884822420738365",
            "extra": "mean: 654.7212216748004 usec\nrounds: 812"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-e2e]",
            "value": 49.640953316415896,
            "unit": "iter/sec",
            "range": "stddev: 0.00041304357580545647",
            "extra": "mean: 20.14465744897988 msec\nrounds: 49"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-rich-e2e]",
            "value": 20.94072365564082,
            "unit": "iter/sec",
            "range": "stddev: 0.0012466003184806844",
            "extra": "mean: 47.75384157894797 msec\nrounds: 19"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-cold]",
            "value": 299.18933668684093,
            "unit": "iter/sec",
            "range": "stddev: 0.0000687315635453276",
            "extra": "mean: 3.3423651092441573 msec\nrounds: 238"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-warm]",
            "value": 12223.172255033172,
            "unit": "iter/sec",
            "range": "stddev: 0.000003640767974484968",
            "extra": "mean: 81.81182258870868 usec\nrounds: 6003"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-e2e]",
            "value": 16.072443226921468,
            "unit": "iter/sec",
            "range": "stddev: 0.0009700861509880821",
            "extra": "mean: 62.21829412500224 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-cold]",
            "value": 299.2134613144091,
            "unit": "iter/sec",
            "range": "stddev: 0.00008764507816578406",
            "extra": "mean: 3.3420956250000224 msec\nrounds: 240"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-warm]",
            "value": 6941.156658993484,
            "unit": "iter/sec",
            "range": "stddev: 0.000007179939311705465",
            "extra": "mean: 144.06820781149278 usec\nrounds: 4071"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-e2e]",
            "value": 16.584429991128292,
            "unit": "iter/sec",
            "range": "stddev: 0.002350759728032582",
            "extra": "mean: 60.297520055554635 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-cold]",
            "value": 297.3718520609002,
            "unit": "iter/sec",
            "range": "stddev: 0.00008284214361646799",
            "extra": "mean: 3.36279305882389 msec\nrounds: 238"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-warm]",
            "value": 5565.66433124019,
            "unit": "iter/sec",
            "range": "stddev: 0.000007843634477528467",
            "extra": "mean: 179.67307054199787 usec\nrounds: 3303"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-e2e]",
            "value": 16.581615381425788,
            "unit": "iter/sec",
            "range": "stddev: 0.0016187903382980403",
            "extra": "mean: 60.307755125002416 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-cold]",
            "value": 286.3167832975494,
            "unit": "iter/sec",
            "range": "stddev: 0.00007605415440789022",
            "extra": "mean: 3.492634935622228 msec\nrounds: 233"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-warm]",
            "value": 5211.532084810032,
            "unit": "iter/sec",
            "range": "stddev: 0.000008940259919120426",
            "extra": "mean: 191.8821536021401 usec\nrounds: 3151"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-e2e]",
            "value": 16.708462590983498,
            "unit": "iter/sec",
            "range": "stddev: 0.0013691641515070716",
            "extra": "mean: 59.849911058820986 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_help[cappa-warm]",
            "value": 212.18849234363321,
            "unit": "iter/sec",
            "range": "stddev: 0.00011328506587261801",
            "extra": "mean: 4.712790919785266 msec\nrounds: 187"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_help[cappa-e2e]",
            "value": 11.959338554338379,
            "unit": "iter/sec",
            "range": "stddev: 0.0010272571294060564",
            "extra": "mean: 83.61666453846138 msec\nrounds: 13"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-warm]",
            "value": 10373.194182240226,
            "unit": "iter/sec",
            "range": "stddev: 0.0000039809192931357005",
            "extra": "mean: 96.40232144811127 usec\nrounds: 1851"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-cold]",
            "value": 2683.140061463187,
            "unit": "iter/sec",
            "range": "stddev: 0.00001171491203698495",
            "extra": "mean: 372.69765166663484 usec\nrounds: 1800"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-e2e]",
            "value": 33.458680873763036,
            "unit": "iter/sec",
            "range": "stddev: 0.0006818656381587702",
            "extra": "mean: 29.8876098484851 msec\nrounds: 33"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-rich-e2e]",
            "value": 26.046284847238528,
            "unit": "iter/sec",
            "range": "stddev: 0.0009309840445665395",
            "extra": "mean: 38.39319142307628 msec\nrounds: 26"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-warm]",
            "value": 9575.980301744936,
            "unit": "iter/sec",
            "range": "stddev: 0.0000047780913311494615",
            "extra": "mean: 104.4279508195918 usec\nrounds: 2257"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-cold]",
            "value": 2684.0152187179274,
            "unit": "iter/sec",
            "range": "stddev: 0.000013435965280345987",
            "extra": "mean: 372.57612886325944 usec\nrounds: 1909"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-e2e]",
            "value": 32.76937383298483,
            "unit": "iter/sec",
            "range": "stddev: 0.0008846714473830429",
            "extra": "mean: 30.516298696968846 msec\nrounds: 33"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-rich-e2e]",
            "value": 25.803528527724495,
            "unit": "iter/sec",
            "range": "stddev: 0.0006810316318100852",
            "extra": "mean: 38.754389692307164 msec\nrounds: 26"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-warm]",
            "value": 8042.65322888601,
            "unit": "iter/sec",
            "range": "stddev: 0.000034800768057109136",
            "extra": "mean: 124.33707777035542 usec\nrounds: 2816"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-cold]",
            "value": 2587.2828635095666,
            "unit": "iter/sec",
            "range": "stddev: 0.000016859711562398707",
            "extra": "mean: 386.5058645514824 usec\nrounds: 1639"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-e2e]",
            "value": 32.5301851222007,
            "unit": "iter/sec",
            "range": "stddev: 0.0006151306651356677",
            "extra": "mean: 30.740679656247494 msec\nrounds: 32"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-rich-e2e]",
            "value": 25.564430262247566,
            "unit": "iter/sec",
            "range": "stddev: 0.0017315674361783036",
            "extra": "mean: 39.1168506296327 msec\nrounds: 27"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-warm]",
            "value": 9141.233606199165,
            "unit": "iter/sec",
            "range": "stddev: 0.000004987177610301924",
            "extra": "mean: 109.39442564096011 usec\nrounds: 2730"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-cold]",
            "value": 2640.7432107669188,
            "unit": "iter/sec",
            "range": "stddev: 0.000010995023322518334",
            "extra": "mean: 378.68127272760546 usec\nrounds: 1188"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-e2e]",
            "value": 31.527896101729198,
            "unit": "iter/sec",
            "range": "stddev: 0.001156748519707612",
            "extra": "mean: 31.717942636367464 msec\nrounds: 33"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-rich-e2e]",
            "value": 25.040848886382864,
            "unit": "iter/sec",
            "range": "stddev: 0.0008827153989839946",
            "extra": "mean: 39.934748399995215 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-warm]",
            "value": 6657.4855843203295,
            "unit": "iter/sec",
            "range": "stddev: 0.000007605545768000742",
            "extra": "mean: 150.20685923153843 usec\nrounds: 547"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-rich-warm]",
            "value": 280.58625017694226,
            "unit": "iter/sec",
            "range": "stddev: 0.00006824852683785444",
            "extra": "mean: 3.563966514287082 msec\nrounds: 70"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-e2e]",
            "value": 29.832437997565346,
            "unit": "iter/sec",
            "range": "stddev: 0.0009596346216443597",
            "extra": "mean: 33.520559066664646 msec\nrounds: 30"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-rich-e2e]",
            "value": 12.086293068167757,
            "unit": "iter/sec",
            "range": "stddev: 0.00332007339095209",
            "extra": "mean: 82.73835446153026 msec\nrounds: 13"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-warm]",
            "value": 156.64408417708236,
            "unit": "iter/sec",
            "range": "stddev: 0.00009023670901234391",
            "extra": "mean: 6.383898921261042 msec\nrounds: 127"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-cold]",
            "value": 119.38156684524695,
            "unit": "iter/sec",
            "range": "stddev: 0.0016086381844433067",
            "extra": "mean: 8.37650255752037 msec\nrounds: 113"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-e2e]",
            "value": 15.004056091495855,
            "unit": "iter/sec",
            "range": "stddev: 0.0017844692327753256",
            "extra": "mean: 66.64864446666456 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-warm]",
            "value": 139.28305228252688,
            "unit": "iter/sec",
            "range": "stddev: 0.00011993256836007549",
            "extra": "mean: 7.179624395160174 msec\nrounds: 124"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-cold]",
            "value": 108.16709331747244,
            "unit": "iter/sec",
            "range": "stddev: 0.00017819234829734347",
            "extra": "mean: 9.24495583018933 msec\nrounds: 106"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-e2e]",
            "value": 14.550209249605768,
            "unit": "iter/sec",
            "range": "stddev: 0.001413170794615169",
            "extra": "mean: 68.72753393749953 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-warm]",
            "value": 118.40339736147621,
            "unit": "iter/sec",
            "range": "stddev: 0.0001502561134105144",
            "extra": "mean: 8.445703605506175 msec\nrounds: 109"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-cold]",
            "value": 97.865600082506,
            "unit": "iter/sec",
            "range": "stddev: 0.0002739427045420376",
            "extra": "mean: 10.218095011494803 msec\nrounds: 87"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-e2e]",
            "value": 14.794241555301461,
            "unit": "iter/sec",
            "range": "stddev: 0.001438178377646812",
            "extra": "mean: 67.59386726666321 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-warm]",
            "value": 134.1108246385642,
            "unit": "iter/sec",
            "range": "stddev: 0.0001545585075641091",
            "extra": "mean: 7.456519656001319 msec\nrounds: 125"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-cold]",
            "value": 107.09641267982262,
            "unit": "iter/sec",
            "range": "stddev: 0.00025966805881230253",
            "extra": "mean: 9.337380916666351 msec\nrounds: 108"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-e2e]",
            "value": 14.962388191946587,
            "unit": "iter/sec",
            "range": "stddev: 0.002209159435593289",
            "extra": "mean: 66.83425046666305 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_help[cyclopts-warm]",
            "value": 156.18434563249863,
            "unit": "iter/sec",
            "range": "stddev: 0.0005552789471974105",
            "extra": "mean: 6.402690333338512 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_help[cyclopts-e2e]",
            "value": 7.1206608730925485,
            "unit": "iter/sec",
            "range": "stddev: 0.010583291913425441",
            "extra": "mean: 140.43640300000604 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-warm]",
            "value": 8721.406867269672,
            "unit": "iter/sec",
            "range": "stddev: 0.00003146792056303716",
            "extra": "mean: 114.66040000414068 usec\nrounds: 5"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-cold]",
            "value": 254.62288529540646,
            "unit": "iter/sec",
            "range": "stddev: 0.001969887856814905",
            "extra": "mean: 3.9273767510717956 msec\nrounds: 233"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-e2e]",
            "value": 8.400985497206316,
            "unit": "iter/sec",
            "range": "stddev: 0.005173120533434385",
            "extra": "mean: 119.03365388888511 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-warm]",
            "value": 9824.458924367793,
            "unit": "iter/sec",
            "range": "stddev: 0.000008615407341453297",
            "extra": "mean: 101.78677601467507 usec\nrounds: 1134"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-cold]",
            "value": 264.79634934931977,
            "unit": "iter/sec",
            "range": "stddev: 0.00007443321788312246",
            "extra": "mean: 3.776487109649682 msec\nrounds: 228"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-e2e]",
            "value": 8.303263066139493,
            "unit": "iter/sec",
            "range": "stddev: 0.0029242230399045997",
            "extra": "mean: 120.43457999999735 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-warm]",
            "value": 8872.572989993516,
            "unit": "iter/sec",
            "range": "stddev: 0.000004460801018681695",
            "extra": "mean: 112.706877827638 usec\nrounds: 884"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-cold]",
            "value": 239.72387383799847,
            "unit": "iter/sec",
            "range": "stddev: 0.0016656660788892498",
            "extra": "mean: 4.1714660454543795 msec\nrounds: 220"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-e2e]",
            "value": 7.981634719671208,
            "unit": "iter/sec",
            "range": "stddev: 0.0061512777904150166",
            "extra": "mean: 125.28761777777694 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-warm]",
            "value": 8842.845936180778,
            "unit": "iter/sec",
            "range": "stddev: 0.0000047160861313462826",
            "extra": "mean: 113.08576528609063 usec\nrounds: 1014"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-cold]",
            "value": 239.85842839357156,
            "unit": "iter/sec",
            "range": "stddev: 0.001692533188860733",
            "extra": "mean: 4.169125957746837 msec\nrounds: 213"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-e2e]",
            "value": 8.286202007092177,
            "unit": "iter/sec",
            "range": "stddev: 0.003284856553441894",
            "extra": "mean: 120.68255144444923 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_help[typer-warm]",
            "value": 259.9270466919186,
            "unit": "iter/sec",
            "range": "stddev: 0.00020309606731464382",
            "extra": "mean: 3.847233339996592 msec\nrounds: 50"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_help[typer-e2e]",
            "value": 8.714388563989218,
            "unit": "iter/sec",
            "range": "stddev: 0.0016853131250098383",
            "extra": "mean: 114.75274400000204 msec\nrounds: 9"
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
          "id": "d0fe934020f8fae427226110ca1a6e7f379a9a00",
          "message": "Merge pull request #308 from DanCardin/dc/attached-short-value\n\nfix: Attached short values containing equals signs incorrectly being handled.",
          "timestamp": "2026-12-30T14:45:10-05:00",
          "tree_id": "25339db44ccb8ecb46742d9251ed7ccf488be5ff",
          "url": "https://github.com/DanCardin/cappa/commit/d0fe934020f8fae427226110ca1a6e7f379a9a00"
        },
        "date": 1798660026463,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_arg_propagation.py::test_bench_parse_no_sub",
            "value": 936.167758642179,
            "unit": "iter/sec",
            "range": "stddev: 0.00007313318555299263",
            "extra": "mean: 1.068184618374813 msec\nrounds: 283"
          },
          {
            "name": "benchmarks/bench_arg_propagation.py::test_bench_parse_with_sub",
            "value": 826.1428233717245,
            "unit": "iter/sec",
            "range": "stddev: 0.00008422071409037653",
            "extra": "mean: 1.2104444554982814 msec\nrounds: 764"
          },
          {
            "name": "benchmarks/bench_attr_docstring.py::test_bench_parse",
            "value": 624.5668122410802,
            "unit": "iter/sec",
            "range": "stddev: 0.00008703694207007185",
            "extra": "mean: 1.6011097298170307 msec\nrounds: 322"
          },
          {
            "name": "benchmarks/bench_attr_docstring.py::test_bench_help",
            "value": 83.14411776078263,
            "unit": "iter/sec",
            "range": "stddev: 0.00046269340460368565",
            "extra": "mean: 12.02730905001772 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/bench_destructured.py::test_bench_parse_defaults",
            "value": 603.2375691910372,
            "unit": "iter/sec",
            "range": "stddev: 0.00006876462018415483",
            "extra": "mean: 1.6577216855724606 msec\nrounds: 194"
          },
          {
            "name": "benchmarks/bench_destructured.py::test_bench_parse_full",
            "value": 450.6199887934567,
            "unit": "iter/sec",
            "range": "stddev: 0.00034830058998693193",
            "extra": "mean: 2.219164761593285 msec\nrounds: 453"
          },
          {
            "name": "benchmarks/bench_docstring.py::test_bench_parse",
            "value": 621.0570617740334,
            "unit": "iter/sec",
            "range": "stddev: 0.00008754611189680948",
            "extra": "mean: 1.6101580056807112 msec\nrounds: 176"
          },
          {
            "name": "benchmarks/bench_docstring.py::test_bench_help",
            "value": 78.9192797925252,
            "unit": "iter/sec",
            "range": "stddev: 0.002339534073877849",
            "extra": "mean: 12.671174935059588 msec\nrounds: 77"
          },
          {
            "name": "benchmarks/bench_explicit_parsers.py::test_bench_parse",
            "value": 767.6424673080785,
            "unit": "iter/sec",
            "range": "stddev: 0.000037896142465625124",
            "extra": "mean: 1.3026897840953726 msec\nrounds: 352"
          },
          {
            "name": "benchmarks/bench_explicit_parsers.py::test_bench_parse_argparse",
            "value": 906.8916237507236,
            "unit": "iter/sec",
            "range": "stddev: 0.00006813249678621819",
            "extra": "mean: 1.102667588729289 msec\nrounds: 710"
          },
          {
            "name": "benchmarks/bench_function_command.py::test_bench_invoke",
            "value": 847.1270812411963,
            "unit": "iter/sec",
            "range": "stddev: 0.000050779735949582345",
            "extra": "mean: 1.1804604316684304 msec\nrounds: 461"
          },
          {
            "name": "benchmarks/bench_function_command.py::test_bench_invoke_argparse",
            "value": 981.437902693959,
            "unit": "iter/sec",
            "range": "stddev: 0.00006914430585358137",
            "extra": "mean: 1.0189131653210963 msec\nrounds: 865"
          },
          {
            "name": "benchmarks/bench_many_options.py::test_bench_parse",
            "value": 571.4358954447222,
            "unit": "iter/sec",
            "range": "stddev: 0.00007649663912448872",
            "extra": "mean: 1.7499775704880178 msec\nrounds: 305"
          },
          {
            "name": "benchmarks/bench_many_options.py::test_bench_parse_argparse",
            "value": 673.1315047679357,
            "unit": "iter/sec",
            "range": "stddev: 0.00011055940385438573",
            "extra": "mean: 1.4855938147550432 msec\nrounds: 637"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_parse",
            "value": 1608.6466256418596,
            "unit": "iter/sec",
            "range": "stddev: 0.000021939436505541197",
            "extra": "mean: 621.6405667099162 usec\nrounds: 757"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_invoke",
            "value": 1375.5637178575057,
            "unit": "iter/sec",
            "range": "stddev: 0.000038255284738701285",
            "extra": "mean: 726.974684646044 usec\nrounds: 1094"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_parse_argparse",
            "value": 2014.6062926765587,
            "unit": "iter/sec",
            "range": "stddev: 0.0000548055832312747",
            "extra": "mean: 496.37490145601765 usec\nrounds: 1441"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_shallow",
            "value": 1002.4718421080395,
            "unit": "iter/sec",
            "range": "stddev: 0.000035053696854807465",
            "extra": "mean: 997.534252829644 usec\nrounds: 265"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_deep",
            "value": 814.1110716724007,
            "unit": "iter/sec",
            "range": "stddev: 0.0000427932198406255",
            "extra": "mean: 1.228333620307772 msec\nrounds: 719"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_argparse_deep",
            "value": 617.7701122649823,
            "unit": "iter/sec",
            "range": "stddev: 0.00013849078713973584",
            "extra": "mean: 1.6187251214430174 msec\nrounds: 527"
          },
          {
            "name": "benchmarks/bench_value_from.py::test_bench_parse_explicit",
            "value": 1022.8348153839803,
            "unit": "iter/sec",
            "range": "stddev: 0.00005307774212265429",
            "extra": "mean: 977.674972497482 usec\nrounds: 400"
          },
          {
            "name": "benchmarks/bench_value_from.py::test_bench_parse_value_from",
            "value": 1107.536188960631,
            "unit": "iter/sec",
            "range": "stddev: 0.0000388373641235617",
            "extra": "mean: 902.9050336842279 usec\nrounds: 950"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-warm]",
            "value": 23706.626031859934,
            "unit": "iter/sec",
            "range": "stddev: 0.000003830213445691087",
            "extra": "mean: 42.18229952487016 usec\nrounds: 8203"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-cold]",
            "value": 442.9035080690623,
            "unit": "iter/sec",
            "range": "stddev: 0.000899457994934",
            "extra": "mean: 2.25782813136822 msec\nrounds: 373"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-e2e]",
            "value": 33.50927949172521,
            "unit": "iter/sec",
            "range": "stddev: 0.0014649321517528563",
            "extra": "mean: 29.84247990909325 msec\nrounds: 33"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-rich-e2e]",
            "value": 13.592783319480919,
            "unit": "iter/sec",
            "range": "stddev: 0.002654764613477359",
            "extra": "mean: 73.56844999999514 msec\nrounds: 13"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-warm]",
            "value": 21671.195969470067,
            "unit": "iter/sec",
            "range": "stddev: 0.000005230086599427048",
            "extra": "mean: 46.144199951344596 usec\nrounds: 8197"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-cold]",
            "value": 448.3713848814772,
            "unit": "iter/sec",
            "range": "stddev: 0.0003290420749237646",
            "extra": "mean: 2.230293978872761 msec\nrounds: 426"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-e2e]",
            "value": 34.87247828653607,
            "unit": "iter/sec",
            "range": "stddev: 0.0006975191639101947",
            "extra": "mean: 28.675908599994468 msec\nrounds: 35"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-rich-e2e]",
            "value": 13.837291878778753,
            "unit": "iter/sec",
            "range": "stddev: 0.0016917599854885932",
            "extra": "mean: 72.26847628571217 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-warm]",
            "value": 14890.335971771156,
            "unit": "iter/sec",
            "range": "stddev: 0.000008331131549890747",
            "extra": "mean: 67.15765190898196 usec\nrounds: 6076"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-cold]",
            "value": 441.1895071922129,
            "unit": "iter/sec",
            "range": "stddev: 0.0012160979107627538",
            "extra": "mean: 2.2665996894716045 msec\nrounds: 380"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-e2e]",
            "value": 33.53077966809724,
            "unit": "iter/sec",
            "range": "stddev: 0.0012971224618908072",
            "extra": "mean: 29.823344696975447 msec\nrounds: 33"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-rich-e2e]",
            "value": 13.501579086010768,
            "unit": "iter/sec",
            "range": "stddev: 0.002878933984472038",
            "extra": "mean: 74.06541069230326 msec\nrounds: 13"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-warm]",
            "value": 19049.074483890687,
            "unit": "iter/sec",
            "range": "stddev: 0.00001043253449292418",
            "extra": "mean: 52.49598876027674 usec\nrounds: 3648"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-cold]",
            "value": 456.236269790268,
            "unit": "iter/sec",
            "range": "stddev: 0.00023463541913150944",
            "extra": "mean: 2.1918467825008747 msec\nrounds: 400"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-e2e]",
            "value": 33.93494311078289,
            "unit": "iter/sec",
            "range": "stddev: 0.0010248918817751613",
            "extra": "mean: 29.468150181817993 msec\nrounds: 33"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-rich-e2e]",
            "value": 13.561973889080583,
            "unit": "iter/sec",
            "range": "stddev: 0.002371739065991358",
            "extra": "mean: 73.735579214258 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-warm]",
            "value": 4220.66567587148,
            "unit": "iter/sec",
            "range": "stddev: 0.000039353154773347825",
            "extra": "mean: 236.92945065911212 usec\nrounds: 1216"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-rich-warm]",
            "value": 746.2057871651097,
            "unit": "iter/sec",
            "range": "stddev: 0.000861968553092559",
            "extra": "mean: 1.3401128980774502 msec\nrounds: 520"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-e2e]",
            "value": 31.33281409639422,
            "unit": "iter/sec",
            "range": "stddev: 0.0017330054302269742",
            "extra": "mean: 31.915422499987958 msec\nrounds: 28"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-rich-e2e]",
            "value": 12.579065730751061,
            "unit": "iter/sec",
            "range": "stddev: 0.0018311349262287843",
            "extra": "mean: 79.49715991668427 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-cold]",
            "value": 136.07174710325768,
            "unit": "iter/sec",
            "range": "stddev: 0.00014946961083357646",
            "extra": "mean: 7.349064161285094 msec\nrounds: 124"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-warm]",
            "value": 6099.715343933455,
            "unit": "iter/sec",
            "range": "stddev: 0.00000989417558463378",
            "extra": "mean: 163.94207657486214 usec\nrounds: 3761"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-e2e]",
            "value": 9.585504174847193,
            "unit": "iter/sec",
            "range": "stddev: 0.003961284145162681",
            "extra": "mean: 104.32419429997708 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-cold]",
            "value": 132.14152804286755,
            "unit": "iter/sec",
            "range": "stddev: 0.00022932383844268748",
            "extra": "mean: 7.5676436833362 msec\nrounds: 120"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-warm]",
            "value": 3110.050786775548,
            "unit": "iter/sec",
            "range": "stddev: 0.00002118825569341088",
            "extra": "mean: 321.5381575928489 usec\nrounds: 1396"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-e2e]",
            "value": 9.805414087236429,
            "unit": "iter/sec",
            "range": "stddev: 0.0013942337909263233",
            "extra": "mean: 101.98447419999184 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-cold]",
            "value": 130.90625139877426,
            "unit": "iter/sec",
            "range": "stddev: 0.0003572177311599209",
            "extra": "mean: 7.639054585359272 msec\nrounds: 123"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-warm]",
            "value": 2577.066012341933,
            "unit": "iter/sec",
            "range": "stddev: 0.000023848735007046863",
            "extra": "mean: 388.03817799422245 usec\nrounds: 1854"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-e2e]",
            "value": 10.019769451460995,
            "unit": "iter/sec",
            "range": "stddev: 0.0012035550982626552",
            "extra": "mean: 99.80269554547374 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-cold]",
            "value": 131.77692283288079,
            "unit": "iter/sec",
            "range": "stddev: 0.00016083008580249498",
            "extra": "mean: 7.58858211667454 msec\nrounds: 120"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-warm]",
            "value": 2287.331204382576,
            "unit": "iter/sec",
            "range": "stddev: 0.00002225291870682563",
            "extra": "mean: 437.190730439028 usec\nrounds: 1636"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-e2e]",
            "value": 9.820480474184345,
            "unit": "iter/sec",
            "range": "stddev: 0.002893419527852044",
            "extra": "mean: 101.82801163637123 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_help[cappa-warm]",
            "value": 99.15632899448221,
            "unit": "iter/sec",
            "range": "stddev: 0.0002635032469871308",
            "extra": "mean: 10.085084937499525 msec\nrounds: 96"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_help[cappa-e2e]",
            "value": 6.4360950272929704,
            "unit": "iter/sec",
            "range": "stddev: 0.0023124021443753995",
            "extra": "mean: 155.37371585711364 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-warm]",
            "value": 5150.0347822911735,
            "unit": "iter/sec",
            "range": "stddev: 0.000014739487379251881",
            "extra": "mean: 194.1734458645957 usec\nrounds: 1487"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-cold]",
            "value": 1329.0310789307212,
            "unit": "iter/sec",
            "range": "stddev: 0.00003677470075377493",
            "extra": "mean: 752.4278520292808 usec\nrounds: 1034"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-e2e]",
            "value": 20.26753788434678,
            "unit": "iter/sec",
            "range": "stddev: 0.0018505864464382978",
            "extra": "mean: 49.339984250002544 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-rich-e2e]",
            "value": 15.571532451764208,
            "unit": "iter/sec",
            "range": "stddev: 0.0020012498607849035",
            "extra": "mean: 64.21975506249566 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-warm]",
            "value": 4763.410599736608,
            "unit": "iter/sec",
            "range": "stddev: 0.000011922508162465522",
            "extra": "mean: 209.93361354473512 usec\nrounds: 1506"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-cold]",
            "value": 1315.779949192934,
            "unit": "iter/sec",
            "range": "stddev: 0.000025735558571639744",
            "extra": "mean: 760.0055013859836 usec\nrounds: 1081"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-e2e]",
            "value": 20.508126029994823,
            "unit": "iter/sec",
            "range": "stddev: 0.0010986472708467854",
            "extra": "mean: 48.761159285710335 msec\nrounds: 21"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-rich-e2e]",
            "value": 15.869908866035242,
            "unit": "iter/sec",
            "range": "stddev: 0.0010620273518268095",
            "extra": "mean: 63.01233412500551 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-warm]",
            "value": 4264.059244075779,
            "unit": "iter/sec",
            "range": "stddev: 0.000015751508822706376",
            "extra": "mean: 234.5183175841983 usec\nrounds: 2201"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-cold]",
            "value": 1251.7683506211965,
            "unit": "iter/sec",
            "range": "stddev: 0.00006170231794385344",
            "extra": "mean: 798.8698543973769 usec\nrounds: 989"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-e2e]",
            "value": 20.178394440991877,
            "unit": "iter/sec",
            "range": "stddev: 0.0014950901042775381",
            "extra": "mean: 49.55795679999824 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-rich-e2e]",
            "value": 15.285996908376127,
            "unit": "iter/sec",
            "range": "stddev: 0.0023356666667460934",
            "extra": "mean: 65.41935118749365 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-warm]",
            "value": 4545.974446581694,
            "unit": "iter/sec",
            "range": "stddev: 0.000011477763387692788",
            "extra": "mean: 219.97483966324123 usec\nrounds: 2133"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-cold]",
            "value": 1275.1158556105322,
            "unit": "iter/sec",
            "range": "stddev: 0.000047249184343543476",
            "extra": "mean: 784.2424636161353 usec\nrounds: 852"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-e2e]",
            "value": 20.08581776590661,
            "unit": "iter/sec",
            "range": "stddev: 0.0016758099187372125",
            "extra": "mean: 49.78637223809658 msec\nrounds: 21"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-rich-e2e]",
            "value": 15.050130573986962,
            "unit": "iter/sec",
            "range": "stddev: 0.001952822616572776",
            "extra": "mean: 66.44460625002324 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-warm]",
            "value": 2919.393804522425,
            "unit": "iter/sec",
            "range": "stddev: 0.00003425274696461583",
            "extra": "mean: 342.5368644856692 usec\nrounds: 428"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-rich-warm]",
            "value": 129.40336106305372,
            "unit": "iter/sec",
            "range": "stddev: 0.00023387960453765213",
            "extra": "mean: 7.727774547623497 msec\nrounds: 42"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-e2e]",
            "value": 17.72693182494087,
            "unit": "iter/sec",
            "range": "stddev: 0.0026112905716196236",
            "extra": "mean: 56.41134122223295 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-rich-e2e]",
            "value": 7.165275254702794,
            "unit": "iter/sec",
            "range": "stddev: 0.003427815295142214",
            "extra": "mean: 139.56197974999895 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-warm]",
            "value": 75.17665623531155,
            "unit": "iter/sec",
            "range": "stddev: 0.00035731806442228963",
            "extra": "mean: 13.302001579717581 msec\nrounds: 69"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-cold]",
            "value": 56.04280100797003,
            "unit": "iter/sec",
            "range": "stddev: 0.0004969578420631816",
            "extra": "mean: 17.843505000005027 msec\nrounds: 54"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-e2e]",
            "value": 8.66942696469028,
            "unit": "iter/sec",
            "range": "stddev: 0.00574972623051424",
            "extra": "mean: 115.34787755556408 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-warm]",
            "value": 66.62830158909142,
            "unit": "iter/sec",
            "range": "stddev: 0.0001554282830005956",
            "extra": "mean: 15.00863711290703 msec\nrounds: 62"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-cold]",
            "value": 51.75492377084845,
            "unit": "iter/sec",
            "range": "stddev: 0.0004360922230091757",
            "extra": "mean: 19.32183311538875 msec\nrounds: 52"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-e2e]",
            "value": 8.762130577122187,
            "unit": "iter/sec",
            "range": "stddev: 0.0016970882089122048",
            "extra": "mean: 114.1274934444583 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-warm]",
            "value": 56.76544115970193,
            "unit": "iter/sec",
            "range": "stddev: 0.00031969484303638455",
            "extra": "mean: 17.61635212499511 msec\nrounds: 56"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-cold]",
            "value": 45.468266492411175,
            "unit": "iter/sec",
            "range": "stddev: 0.00037776215341047017",
            "extra": "mean: 21.99336102173378 msec\nrounds: 46"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-e2e]",
            "value": 8.35823110301182,
            "unit": "iter/sec",
            "range": "stddev: 0.003984469891284502",
            "extra": "mean: 119.64254011110773 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-warm]",
            "value": 63.250770062854464,
            "unit": "iter/sec",
            "range": "stddev: 0.00017431043277226798",
            "extra": "mean: 15.810084193540499 msec\nrounds: 62"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-cold]",
            "value": 48.79953439187264,
            "unit": "iter/sec",
            "range": "stddev: 0.000502173426586038",
            "extra": "mean: 20.491998795925927 msec\nrounds: 49"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-e2e]",
            "value": 8.615235014849052,
            "unit": "iter/sec",
            "range": "stddev: 0.0021279872717856283",
            "extra": "mean: 116.07344411109149 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_help[cyclopts-warm]",
            "value": 76.28207352483628,
            "unit": "iter/sec",
            "range": "stddev: 0.00048433121146263544",
            "extra": "mean: 13.109239875007006 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_help[cyclopts-e2e]",
            "value": 4.331753124521363,
            "unit": "iter/sec",
            "range": "stddev: 0.004766495001727419",
            "extra": "mean: 230.85341460000564 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-warm]",
            "value": 4383.204262625251,
            "unit": "iter/sec",
            "range": "stddev: 0.00002662332172184017",
            "extra": "mean: 228.14359999756562 usec\nrounds: 5"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-cold]",
            "value": 115.71281502264429,
            "unit": "iter/sec",
            "range": "stddev: 0.0023226896821557296",
            "extra": "mean: 8.642085146786084 msec\nrounds: 109"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-e2e]",
            "value": 4.912617021239918,
            "unit": "iter/sec",
            "range": "stddev: 0.0028579152487420057",
            "extra": "mean: 203.55749199997794 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-warm]",
            "value": 4799.120312191159,
            "unit": "iter/sec",
            "range": "stddev: 0.000012145292657964968",
            "extra": "mean: 208.37152122644426 usec\nrounds: 848"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-cold]",
            "value": 110.28349910327125,
            "unit": "iter/sec",
            "range": "stddev: 0.00035647048479183147",
            "extra": "mean: 9.067539642205077 msec\nrounds: 109"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-e2e]",
            "value": 4.677486575603157,
            "unit": "iter/sec",
            "range": "stddev: 0.006211168351553186",
            "extra": "mean: 213.79003099993952 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-warm]",
            "value": 4255.005940938437,
            "unit": "iter/sec",
            "range": "stddev: 0.000014942422887475541",
            "extra": "mean: 235.01729818488838 usec\nrounds: 607"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-cold]",
            "value": 107.91398059734206,
            "unit": "iter/sec",
            "range": "stddev: 0.0005885055540512062",
            "extra": "mean: 9.266639915093911 msec\nrounds: 106"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-e2e]",
            "value": 4.9383408587676945,
            "unit": "iter/sec",
            "range": "stddev: 0.004449196377776735",
            "extra": "mean: 202.49716019998232 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-warm]",
            "value": 4515.405283091425,
            "unit": "iter/sec",
            "range": "stddev: 0.000016880510472376345",
            "extra": "mean: 221.46406298115514 usec\nrounds: 651"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-cold]",
            "value": 109.56361312835693,
            "unit": "iter/sec",
            "range": "stddev: 0.003225539716108387",
            "extra": "mean: 9.127117766995061 msec\nrounds: 103"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-e2e]",
            "value": 4.820816317254603,
            "unit": "iter/sec",
            "range": "stddev: 0.0055232077255433975",
            "extra": "mean: 207.43374859996493 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_help[typer-warm]",
            "value": 126.24174536782449,
            "unit": "iter/sec",
            "range": "stddev: 0.0001885743965996761",
            "extra": "mean: 7.921310000003155 msec\nrounds: 31"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_help[typer-e2e]",
            "value": 5.074206633813309,
            "unit": "iter/sec",
            "range": "stddev: 0.005538950263320575",
            "extra": "mean: 197.07514340000216 msec\nrounds: 5"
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
          "id": "507e5f29bcc16b1ac85054c22be048824fc5d5b3",
          "message": "Merge pull request #311 from MumuTW/fix/numeric-enum-choices\n\nfix: Parse numeric enum choices as shown in CLI help.",
          "timestamp": "2027-01-01T17:48:35-05:00",
          "tree_id": "858274779048e232bce1ff19a3292f6cd66662d2",
          "url": "https://github.com/DanCardin/cappa/commit/507e5f29bcc16b1ac85054c22be048824fc5d5b3"
        },
        "date": 1798843809183,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_arg_propagation.py::test_bench_parse_no_sub",
            "value": 2038.2004123684324,
            "unit": "iter/sec",
            "range": "stddev: 0.00006036740514114844",
            "extra": "mean: 490.62888709652384 usec\nrounds: 434"
          },
          {
            "name": "benchmarks/bench_arg_propagation.py::test_bench_parse_with_sub",
            "value": 1779.7870108795582,
            "unit": "iter/sec",
            "range": "stddev: 0.00008649781638092568",
            "extra": "mean: 561.8649837801698 usec\nrounds: 1418"
          },
          {
            "name": "benchmarks/bench_attr_docstring.py::test_bench_parse",
            "value": 1340.676171250381,
            "unit": "iter/sec",
            "range": "stddev: 0.00007312047492405523",
            "extra": "mean: 745.8922754384083 usec\nrounds: 570"
          },
          {
            "name": "benchmarks/bench_attr_docstring.py::test_bench_help",
            "value": 161.45592651083751,
            "unit": "iter/sec",
            "range": "stddev: 0.0002711850886178006",
            "extra": "mean: 6.193640714284194 msec\nrounds: 35"
          },
          {
            "name": "benchmarks/bench_destructured.py::test_bench_parse_defaults",
            "value": 1318.4646368833894,
            "unit": "iter/sec",
            "range": "stddev: 0.0000533178831942848",
            "extra": "mean: 758.4579608929203 usec\nrounds: 358"
          },
          {
            "name": "benchmarks/bench_destructured.py::test_bench_parse_full",
            "value": 1092.92525764812,
            "unit": "iter/sec",
            "range": "stddev: 0.000060330178791194056",
            "extra": "mean: 914.9756518134762 usec\nrounds: 965"
          },
          {
            "name": "benchmarks/bench_docstring.py::test_bench_parse",
            "value": 1344.9078666068863,
            "unit": "iter/sec",
            "range": "stddev: 0.00006130779405673957",
            "extra": "mean: 743.5453571425186 usec\nrounds: 294"
          },
          {
            "name": "benchmarks/bench_docstring.py::test_bench_help",
            "value": 160.7301629877828,
            "unit": "iter/sec",
            "range": "stddev: 0.0012287339181626437",
            "extra": "mean: 6.221607577639368 msec\nrounds: 161"
          },
          {
            "name": "benchmarks/bench_explicit_parsers.py::test_bench_parse",
            "value": 1736.995021771517,
            "unit": "iter/sec",
            "range": "stddev: 0.00005082660913213472",
            "extra": "mean: 575.7068888891375 usec\nrounds: 666"
          },
          {
            "name": "benchmarks/bench_explicit_parsers.py::test_bench_parse_argparse",
            "value": 1970.3168678198415,
            "unit": "iter/sec",
            "range": "stddev: 0.000045992043953044034",
            "extra": "mean: 507.5325783037636 usec\nrounds: 1226"
          },
          {
            "name": "benchmarks/bench_function_command.py::test_bench_invoke",
            "value": 1928.8951361291147,
            "unit": "iter/sec",
            "range": "stddev: 0.00004444247691109156",
            "extra": "mean: 518.4315006396816 usec\nrounds: 781"
          },
          {
            "name": "benchmarks/bench_function_command.py::test_bench_invoke_argparse",
            "value": 2087.9863982763122,
            "unit": "iter/sec",
            "range": "stddev: 0.00004016293349346658",
            "extra": "mean: 478.9303229300374 usec\nrounds: 1570"
          },
          {
            "name": "benchmarks/bench_many_options.py::test_bench_parse",
            "value": 1166.660192867907,
            "unit": "iter/sec",
            "range": "stddev: 0.000894935111944384",
            "extra": "mean: 857.1476134295629 usec\nrounds: 551"
          },
          {
            "name": "benchmarks/bench_many_options.py::test_bench_parse_argparse",
            "value": 1346.812542761856,
            "unit": "iter/sec",
            "range": "stddev: 0.00006883171399820852",
            "extra": "mean: 742.4938276483072 usec\nrounds: 1114"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_parse",
            "value": 3807.2363170832077,
            "unit": "iter/sec",
            "range": "stddev: 0.00001384375278055075",
            "extra": "mean: 262.65771722994015 usec\nrounds: 1213"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_invoke",
            "value": 3293.117472307037,
            "unit": "iter/sec",
            "range": "stddev: 0.000011412487893884837",
            "extra": "mean: 303.66362828212044 usec\nrounds: 2171"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_parse_argparse",
            "value": 4504.969316655549,
            "unit": "iter/sec",
            "range": "stddev: 0.000027886685574517214",
            "extra": "mean: 221.97709456152114 usec\nrounds: 2464"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_shallow",
            "value": 2202.167371256637,
            "unit": "iter/sec",
            "range": "stddev: 0.000016652267781377695",
            "extra": "mean: 454.09809129510603 usec\nrounds: 471"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_deep",
            "value": 1814.137033617675,
            "unit": "iter/sec",
            "range": "stddev: 0.000018846529519937465",
            "extra": "mean: 551.2262753414182 usec\nrounds: 1391"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_argparse_deep",
            "value": 1283.9330461814384,
            "unit": "iter/sec",
            "range": "stddev: 0.00007517755724115521",
            "extra": "mean: 778.8568126461989 usec\nrounds: 854"
          },
          {
            "name": "benchmarks/bench_value_from.py::test_bench_parse_explicit",
            "value": 2270.2561412875516,
            "unit": "iter/sec",
            "range": "stddev: 0.00010364264924399524",
            "extra": "mean: 440.4789317882258 usec\nrounds: 777"
          },
          {
            "name": "benchmarks/bench_value_from.py::test_bench_parse_value_from",
            "value": 2532.752554074946,
            "unit": "iter/sec",
            "range": "stddev: 0.000019571621922337647",
            "extra": "mean: 394.8273582395958 usec\nrounds: 1954"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-warm]",
            "value": 53391.610419131226,
            "unit": "iter/sec",
            "range": "stddev: 0.000001415361300107011",
            "extra": "mean: 18.729534324772516 usec\nrounds: 9818"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-cold]",
            "value": 933.3525829147833,
            "unit": "iter/sec",
            "range": "stddev: 0.0008334359026150194",
            "extra": "mean: 1.0714064741505105 msec\nrounds: 677"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-e2e]",
            "value": 55.183550378315545,
            "unit": "iter/sec",
            "range": "stddev: 0.0005557525025493338",
            "extra": "mean: 18.121342196078626 msec\nrounds: 51"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-rich-e2e]",
            "value": 22.403204678226693,
            "unit": "iter/sec",
            "range": "stddev: 0.0014110161575900688",
            "extra": "mean: 44.63647118181639 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-warm]",
            "value": 47473.9662209588,
            "unit": "iter/sec",
            "range": "stddev: 0.0000023891252170009504",
            "extra": "mean: 21.064176423467227 usec\nrounds: 7516"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-cold]",
            "value": 920.5743924186515,
            "unit": "iter/sec",
            "range": "stddev: 0.0008669569940796434",
            "extra": "mean: 1.0862783151860995 msec\nrounds: 698"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-e2e]",
            "value": 55.91459483370459,
            "unit": "iter/sec",
            "range": "stddev: 0.0001870824605508146",
            "extra": "mean: 17.884418244898253 msec\nrounds: 49"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-rich-e2e]",
            "value": 22.58744388369247,
            "unit": "iter/sec",
            "range": "stddev: 0.0008730239796112492",
            "extra": "mean: 44.27238447826198 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-warm]",
            "value": 30914.635819857634,
            "unit": "iter/sec",
            "range": "stddev: 0.00000204746837048326",
            "extra": "mean: 32.34713828838515 usec\nrounds: 6660"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-cold]",
            "value": 914.6587545965145,
            "unit": "iter/sec",
            "range": "stddev: 0.0008104958691117808",
            "extra": "mean: 1.0933039179635164 msec\nrounds: 707"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-e2e]",
            "value": 56.04544212667524,
            "unit": "iter/sec",
            "range": "stddev: 0.0003405180959861073",
            "extra": "mean: 17.842664132076543 msec\nrounds: 53"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-rich-e2e]",
            "value": 22.95004078331931,
            "unit": "iter/sec",
            "range": "stddev: 0.001744003923400909",
            "extra": "mean: 43.57290731817898 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-warm]",
            "value": 42071.02522103722,
            "unit": "iter/sec",
            "range": "stddev: 0.000002221844030806575",
            "extra": "mean: 23.76932805288423 usec\nrounds: 4545"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-cold]",
            "value": 923.0946958509902,
            "unit": "iter/sec",
            "range": "stddev: 0.0008221151334925782",
            "extra": "mean: 1.083312475409808 msec\nrounds: 732"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-e2e]",
            "value": 56.20115984009605,
            "unit": "iter/sec",
            "range": "stddev: 0.00012414092929133736",
            "extra": "mean: 17.793227094337684 msec\nrounds: 53"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-rich-e2e]",
            "value": 22.980738808671465,
            "unit": "iter/sec",
            "range": "stddev: 0.00041249877454877827",
            "extra": "mean: 43.51470195652126 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-warm]",
            "value": 8792.548204476841,
            "unit": "iter/sec",
            "range": "stddev: 0.000033190118164076545",
            "extra": "mean: 113.73267188809233 usec\nrounds: 1213"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-rich-warm]",
            "value": 1618.2522739711133,
            "unit": "iter/sec",
            "range": "stddev: 0.000043238444560077886",
            "extra": "mean: 617.9506224613843 usec\nrounds: 837"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-e2e]",
            "value": 52.86949115671107,
            "unit": "iter/sec",
            "range": "stddev: 0.0006095392218504208",
            "extra": "mean: 18.91450017999773 msec\nrounds: 50"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-rich-e2e]",
            "value": 21.39054157758916,
            "unit": "iter/sec",
            "range": "stddev: 0.0010100703778502386",
            "extra": "mean: 46.74963447618823 msec\nrounds: 21"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-cold]",
            "value": 302.72959580156356,
            "unit": "iter/sec",
            "range": "stddev: 0.000048428725950632484",
            "extra": "mean: 3.3032779545462434 msec\nrounds: 220"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-warm]",
            "value": 12239.251307347524,
            "unit": "iter/sec",
            "range": "stddev: 0.0000032010238288957534",
            "extra": "mean: 81.70434407206554 usec\nrounds: 6208"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-e2e]",
            "value": 17.212051597872414,
            "unit": "iter/sec",
            "range": "stddev: 0.00040758645444268475",
            "extra": "mean: 58.098826529407475 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-cold]",
            "value": 294.78227143018046,
            "unit": "iter/sec",
            "range": "stddev: 0.00008239001668045678",
            "extra": "mean: 3.39233426470442 msec\nrounds: 238"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-warm]",
            "value": 6932.461685081623,
            "unit": "iter/sec",
            "range": "stddev: 0.000006459563390733736",
            "extra": "mean: 144.24890398629387 usec\nrounds: 3989"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-e2e]",
            "value": 16.787241588955176,
            "unit": "iter/sec",
            "range": "stddev: 0.001754873402122794",
            "extra": "mean: 59.569047999996 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-cold]",
            "value": 287.63821018331265,
            "unit": "iter/sec",
            "range": "stddev: 0.0001381512378721949",
            "extra": "mean: 3.4765895649353995 msec\nrounds: 154"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-warm]",
            "value": 5605.870401759996,
            "unit": "iter/sec",
            "range": "stddev: 0.000006209785710571174",
            "extra": "mean: 178.3844306650479 usec\nrounds: 3411"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-e2e]",
            "value": 17.216282225458293,
            "unit": "iter/sec",
            "range": "stddev: 0.0006599604638650071",
            "extra": "mean: 58.08454966666766 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-cold]",
            "value": 289.99166554279145,
            "unit": "iter/sec",
            "range": "stddev: 0.0001785012553164869",
            "extra": "mean: 3.448374966667582 msec\nrounds: 240"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-warm]",
            "value": 5212.585017669709,
            "unit": "iter/sec",
            "range": "stddev: 0.000006671043877912557",
            "extra": "mean: 191.8433937499692 usec\nrounds: 3040"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-e2e]",
            "value": 16.400058089735463,
            "unit": "iter/sec",
            "range": "stddev: 0.005449119010789895",
            "extra": "mean: 60.975393777774734 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_help[cappa-warm]",
            "value": 204.16467007359017,
            "unit": "iter/sec",
            "range": "stddev: 0.0012979239266808376",
            "extra": "mean: 4.898007082418103 msec\nrounds: 182"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_help[cappa-e2e]",
            "value": 11.76821407927021,
            "unit": "iter/sec",
            "range": "stddev: 0.009840399475597991",
            "extra": "mean: 84.97466083332957 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-warm]",
            "value": 10536.93338317164,
            "unit": "iter/sec",
            "range": "stddev: 0.000003371711161420456",
            "extra": "mean: 94.90427277419096 usec\nrounds: 1932"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-cold]",
            "value": 2679.331182197217,
            "unit": "iter/sec",
            "range": "stddev: 0.000014003389317419668",
            "extra": "mean: 373.2274705883646 usec\nrounds: 1785"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-e2e]",
            "value": 33.25563607764866,
            "unit": "iter/sec",
            "range": "stddev: 0.00014922404260757095",
            "extra": "mean: 30.070090906248126 msec\nrounds: 32"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-rich-e2e]",
            "value": 26.16348190035976,
            "unit": "iter/sec",
            "range": "stddev: 0.0007490620319861277",
            "extra": "mean: 38.221212444443395 msec\nrounds: 27"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-warm]",
            "value": 9349.44628421347,
            "unit": "iter/sec",
            "range": "stddev: 0.000005917451354341746",
            "extra": "mean: 106.95820582321531 usec\nrounds: 2988"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-cold]",
            "value": 2615.119559629845,
            "unit": "iter/sec",
            "range": "stddev: 0.00001067911546624018",
            "extra": "mean: 382.39169460441195 usec\nrounds: 1742"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-e2e]",
            "value": 33.674100605332946,
            "unit": "iter/sec",
            "range": "stddev: 0.00023642344611973028",
            "extra": "mean: 29.696413030304676 msec\nrounds: 33"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-rich-e2e]",
            "value": 26.407031197155014,
            "unit": "iter/sec",
            "range": "stddev: 0.000250516207402365",
            "extra": "mean: 37.8687021851868 msec\nrounds: 27"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-warm]",
            "value": 8604.092606680599,
            "unit": "iter/sec",
            "range": "stddev: 0.000005198229953891375",
            "extra": "mean: 116.22376068146403 usec\nrounds: 2879"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-cold]",
            "value": 2539.280429296532,
            "unit": "iter/sec",
            "range": "stddev: 0.000009353577854303668",
            "extra": "mean: 393.8123526896296 usec\nrounds: 1636"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-e2e]",
            "value": 33.252405202782775,
            "unit": "iter/sec",
            "range": "stddev: 0.0004131396186343181",
            "extra": "mean: 30.07301258064525 msec\nrounds: 31"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-rich-e2e]",
            "value": 26.287709517087364,
            "unit": "iter/sec",
            "range": "stddev: 0.0002685861435802123",
            "extra": "mean: 38.040590769233305 msec\nrounds: 26"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-warm]",
            "value": 8972.651654826997,
            "unit": "iter/sec",
            "range": "stddev: 0.0000047690819503725045",
            "extra": "mean: 111.44977409905714 usec\nrounds: 2749"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-cold]",
            "value": 2579.2218782389205,
            "unit": "iter/sec",
            "range": "stddev: 0.000008868019474028168",
            "extra": "mean: 387.71383277920813 usec\nrounds: 1202"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-e2e]",
            "value": 33.30688601730918,
            "unit": "iter/sec",
            "range": "stddev: 0.00042370411540955567",
            "extra": "mean: 30.02382148485188 msec\nrounds: 33"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-rich-e2e]",
            "value": 26.091249981875617,
            "unit": "iter/sec",
            "range": "stddev: 0.0008590216403099323",
            "extra": "mean: 38.32702537036952 msec\nrounds: 27"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-warm]",
            "value": 6325.911708913041,
            "unit": "iter/sec",
            "range": "stddev: 0.000008265381177436203",
            "extra": "mean: 158.07998056486096 usec\nrounds: 566"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-rich-warm]",
            "value": 276.2220965338184,
            "unit": "iter/sec",
            "range": "stddev: 0.0001473129825060374",
            "extra": "mean: 3.6202751790987446 msec\nrounds: 67"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-e2e]",
            "value": 29.019240111918197,
            "unit": "iter/sec",
            "range": "stddev: 0.005629323638084385",
            "extra": "mean: 34.45989612902717 msec\nrounds: 31"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-rich-e2e]",
            "value": 12.621380691902981,
            "unit": "iter/sec",
            "range": "stddev: 0.0008492830020529397",
            "extra": "mean: 79.23063446153176 msec\nrounds: 13"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-warm]",
            "value": 158.90259074140693,
            "unit": "iter/sec",
            "range": "stddev: 0.00014483539465611346",
            "extra": "mean: 6.293163600003027 msec\nrounds: 135"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-cold]",
            "value": 121.87367376114224,
            "unit": "iter/sec",
            "range": "stddev: 0.00044866065802429687",
            "extra": "mean: 8.205217493975605 msec\nrounds: 83"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-e2e]",
            "value": 15.582502392091648,
            "unit": "iter/sec",
            "range": "stddev: 0.0008958373656494327",
            "extra": "mean: 64.17454493750085 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-warm]",
            "value": 138.93877575073247,
            "unit": "iter/sec",
            "range": "stddev: 0.0004691697284968553",
            "extra": "mean: 7.1974147936504185 msec\nrounds: 126"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-cold]",
            "value": 109.8965935430974,
            "unit": "iter/sec",
            "range": "stddev: 0.00013650945614695605",
            "extra": "mean: 9.09946312037267 msec\nrounds: 108"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-e2e]",
            "value": 15.460895458654239,
            "unit": "iter/sec",
            "range": "stddev: 0.0012838011940052945",
            "extra": "mean: 64.67930675000133 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-warm]",
            "value": 120.18653684510164,
            "unit": "iter/sec",
            "range": "stddev: 0.00016256328142223836",
            "extra": "mean: 8.32039949107458 msec\nrounds: 112"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-cold]",
            "value": 91.8904944423403,
            "unit": "iter/sec",
            "range": "stddev: 0.0020609788963440565",
            "extra": "mean: 10.882518437502616 msec\nrounds: 96"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-e2e]",
            "value": 15.100973702629972,
            "unit": "iter/sec",
            "range": "stddev: 0.0018676263973247248",
            "extra": "mean: 66.22089539999934 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-warm]",
            "value": 132.50275976428563,
            "unit": "iter/sec",
            "range": "stddev: 0.00021118798262748114",
            "extra": "mean: 7.547012619049892 msec\nrounds: 126"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-cold]",
            "value": 99.98392478452308,
            "unit": "iter/sec",
            "range": "stddev: 0.001798840741966837",
            "extra": "mean: 10.001607780001791 msec\nrounds: 100"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-e2e]",
            "value": 15.407002040055064,
            "unit": "iter/sec",
            "range": "stddev: 0.0005470820627063185",
            "extra": "mean: 64.90555381249408 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_help[cyclopts-warm]",
            "value": 158.40944456101226,
            "unit": "iter/sec",
            "range": "stddev: 0.0001406924058063448",
            "extra": "mean: 6.312754916673195 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_help[cyclopts-e2e]",
            "value": 7.414716512268204,
            "unit": "iter/sec",
            "range": "stddev: 0.0021789917422519642",
            "extra": "mean: 134.86692287499125 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-warm]",
            "value": 8419.407745546761,
            "unit": "iter/sec",
            "range": "stddev: 0.00003622975052814007",
            "extra": "mean: 118.77319999484826 usec\nrounds: 5"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-cold]",
            "value": 252.42584421101978,
            "unit": "iter/sec",
            "range": "stddev: 0.0018681259485920812",
            "extra": "mean: 3.9615594953266062 msec\nrounds: 214"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-e2e]",
            "value": 8.764490676930691,
            "unit": "iter/sec",
            "range": "stddev: 0.0012995013244543013",
            "extra": "mean: 114.09676122220465 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-warm]",
            "value": 9743.640537286927,
            "unit": "iter/sec",
            "range": "stddev: 0.000005022957753174974",
            "extra": "mean: 102.63104392790393 usec\nrounds: 1161"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-cold]",
            "value": 257.45080099667,
            "unit": "iter/sec",
            "range": "stddev: 0.0004221452296138193",
            "extra": "mean: 3.884237283895397 msec\nrounds: 236"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-e2e]",
            "value": 8.660921827178347,
            "unit": "iter/sec",
            "range": "stddev: 0.0016260679642579297",
            "extra": "mean: 115.4611506666596 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-warm]",
            "value": 8766.726433360795,
            "unit": "iter/sec",
            "range": "stddev: 0.0000053615786701259195",
            "extra": "mean: 114.06766340907046 usec\nrounds: 921"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-cold]",
            "value": 236.0067688428179,
            "unit": "iter/sec",
            "range": "stddev: 0.0015953797778966486",
            "extra": "mean: 4.23716660714086 msec\nrounds: 224"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-e2e]",
            "value": 8.712233549332382,
            "unit": "iter/sec",
            "range": "stddev: 0.0013097544314616438",
            "extra": "mean: 114.7811286666701 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-warm]",
            "value": 9316.715678192399,
            "unit": "iter/sec",
            "range": "stddev: 0.000004254986218806371",
            "extra": "mean: 107.3339612950405 usec\nrounds: 1111"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-cold]",
            "value": 247.77730951542455,
            "unit": "iter/sec",
            "range": "stddev: 0.001552629316959571",
            "extra": "mean: 4.0358820666657875 msec\nrounds: 225"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-e2e]",
            "value": 8.604302916858279,
            "unit": "iter/sec",
            "range": "stddev: 0.0017219420976431591",
            "extra": "mean: 116.22091988889831 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_help[typer-warm]",
            "value": 246.0517696464824,
            "unit": "iter/sec",
            "range": "stddev: 0.0003017174889231681",
            "extra": "mean: 4.064185360002739 msec\nrounds: 50"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_help[typer-e2e]",
            "value": 8.88092532587189,
            "unit": "iter/sec",
            "range": "stddev: 0.0019616345813074725",
            "extra": "mean: 112.60087922221373 msec\nrounds: 9"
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
          "id": "b66f80b6e0a54f91866d72ccd690b8b0bb9803c2",
          "message": "Merge pull request #310 from arod19/negative-scientific-numbers\n\nfix: Accept negative numbers in scientific notation",
          "timestamp": "2027-01-01T18:10:29-05:00",
          "tree_id": "c38425877bc3b5b030d450a125899f7542c19cad",
          "url": "https://github.com/DanCardin/cappa/commit/b66f80b6e0a54f91866d72ccd690b8b0bb9803c2"
        },
        "date": 1798845135572,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_arg_propagation.py::test_bench_parse_no_sub",
            "value": 908.2012755532952,
            "unit": "iter/sec",
            "range": "stddev: 0.00011598399674361992",
            "extra": "mean: 1.1010775110294566 msec\nrounds: 272"
          },
          {
            "name": "benchmarks/bench_arg_propagation.py::test_bench_parse_with_sub",
            "value": 820.2959651673877,
            "unit": "iter/sec",
            "range": "stddev: 0.00008581363565913882",
            "extra": "mean: 1.2190721915789773 msec\nrounds: 475"
          },
          {
            "name": "benchmarks/bench_attr_docstring.py::test_bench_parse",
            "value": 628.3189619454325,
            "unit": "iter/sec",
            "range": "stddev: 0.00007253985309219962",
            "extra": "mean: 1.5915483386077511 msec\nrounds: 316"
          },
          {
            "name": "benchmarks/bench_attr_docstring.py::test_bench_help",
            "value": 85.66976558481477,
            "unit": "iter/sec",
            "range": "stddev: 0.00036889356356853095",
            "extra": "mean: 11.672729500000559 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/bench_destructured.py::test_bench_parse_defaults",
            "value": 588.0873773929932,
            "unit": "iter/sec",
            "range": "stddev: 0.00038762236705759803",
            "extra": "mean: 1.7004275868545695 msec\nrounds: 213"
          },
          {
            "name": "benchmarks/bench_destructured.py::test_bench_parse_full",
            "value": 450.7608602961448,
            "unit": "iter/sec",
            "range": "stddev: 0.0003108383310255524",
            "extra": "mean: 2.2184712296072275 msec\nrounds: 331"
          },
          {
            "name": "benchmarks/bench_docstring.py::test_bench_parse",
            "value": 604.2864285240428,
            "unit": "iter/sec",
            "range": "stddev: 0.00021649880953436391",
            "extra": "mean: 1.654844379746339 msec\nrounds: 158"
          },
          {
            "name": "benchmarks/bench_docstring.py::test_bench_help",
            "value": 82.69736702783842,
            "unit": "iter/sec",
            "range": "stddev: 0.0006844430510143441",
            "extra": "mean: 12.09228341772199 msec\nrounds: 79"
          },
          {
            "name": "benchmarks/bench_explicit_parsers.py::test_bench_parse",
            "value": 767.8603793814052,
            "unit": "iter/sec",
            "range": "stddev: 0.00002849192310752986",
            "extra": "mean: 1.302320092105297 msec\nrounds: 380"
          },
          {
            "name": "benchmarks/bench_explicit_parsers.py::test_bench_parse_argparse",
            "value": 907.804885991933,
            "unit": "iter/sec",
            "range": "stddev: 0.00007350205812629119",
            "extra": "mean: 1.1015582923497134 msec\nrounds: 732"
          },
          {
            "name": "benchmarks/bench_function_command.py::test_bench_invoke",
            "value": 849.4935969213767,
            "unit": "iter/sec",
            "range": "stddev: 0.0000406656575970957",
            "extra": "mean: 1.1771719099756242 msec\nrounds: 411"
          },
          {
            "name": "benchmarks/bench_function_command.py::test_bench_invoke_argparse",
            "value": 971.3493153748063,
            "unit": "iter/sec",
            "range": "stddev: 0.0006156229413755753",
            "extra": "mean: 1.0294957582938515 msec\nrounds: 844"
          },
          {
            "name": "benchmarks/bench_many_options.py::test_bench_parse",
            "value": 575.3710579017322,
            "unit": "iter/sec",
            "range": "stddev: 0.00006569147867769575",
            "extra": "mean: 1.7380088662207098 msec\nrounds: 299"
          },
          {
            "name": "benchmarks/bench_many_options.py::test_bench_parse_argparse",
            "value": 678.5881475958996,
            "unit": "iter/sec",
            "range": "stddev: 0.00009687475390179099",
            "extra": "mean: 1.4736479019605595 msec\nrounds: 612"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_parse",
            "value": 1620.0951993060246,
            "unit": "iter/sec",
            "range": "stddev: 0.0000284088795289925",
            "extra": "mean: 617.2476780551875 usec\nrounds: 761"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_invoke",
            "value": 1370.1502818567062,
            "unit": "iter/sec",
            "range": "stddev: 0.00005389845439319482",
            "extra": "mean: 729.8469468946782 usec\nrounds: 1111"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_parse_argparse",
            "value": 2034.007199670007,
            "unit": "iter/sec",
            "range": "stddev: 0.00004915193484848636",
            "extra": "mean: 491.6403443223986 usec\nrounds: 1638"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_shallow",
            "value": 1002.8879422099445,
            "unit": "iter/sec",
            "range": "stddev: 0.00003786036612874576",
            "extra": "mean: 997.1203739835772 usec\nrounds: 246"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_deep",
            "value": 811.2021460065375,
            "unit": "iter/sec",
            "range": "stddev: 0.00006218065557565185",
            "extra": "mean: 1.2327383561827276 msec\nrounds: 744"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_argparse_deep",
            "value": 624.9201315031107,
            "unit": "iter/sec",
            "range": "stddev: 0.00011293391271893514",
            "extra": "mean: 1.600204489483665 msec\nrounds: 523"
          },
          {
            "name": "benchmarks/bench_value_from.py::test_bench_parse_explicit",
            "value": 1007.5396226949716,
            "unit": "iter/sec",
            "range": "stddev: 0.000035111616100305514",
            "extra": "mean: 992.5167978259708 usec\nrounds: 460"
          },
          {
            "name": "benchmarks/bench_value_from.py::test_bench_parse_value_from",
            "value": 1086.014799995717,
            "unit": "iter/sec",
            "range": "stddev: 0.000027111559672384482",
            "extra": "mean: 920.7977644539869 usec\nrounds: 934"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-warm]",
            "value": 22907.000405652623,
            "unit": "iter/sec",
            "range": "stddev: 0.0000034223487037842598",
            "extra": "mean: 43.65477724238552 usec\nrounds: 8094"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-cold]",
            "value": 439.7753038470891,
            "unit": "iter/sec",
            "range": "stddev: 0.0010059950350213864",
            "extra": "mean: 2.2738884863523445 msec\nrounds: 403"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-e2e]",
            "value": 33.83832215482272,
            "unit": "iter/sec",
            "range": "stddev: 0.0004180056168061157",
            "extra": "mean: 29.55229267647 msec\nrounds: 34"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-rich-e2e]",
            "value": 13.40081467993865,
            "unit": "iter/sec",
            "range": "stddev: 0.0014825000087508105",
            "extra": "mean: 74.62232885714215 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-warm]",
            "value": 21372.29629113076,
            "unit": "iter/sec",
            "range": "stddev: 0.000004121524919194129",
            "extra": "mean: 46.7895441078546 usec\nrounds: 6008"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-cold]",
            "value": 441.79235532836844,
            "unit": "iter/sec",
            "range": "stddev: 0.00022879695952059394",
            "extra": "mean: 2.2635067989275997 msec\nrounds: 373"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-e2e]",
            "value": 34.04715445774586,
            "unit": "iter/sec",
            "range": "stddev: 0.0007807479898242562",
            "extra": "mean: 29.371030147058182 msec\nrounds: 34"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-rich-e2e]",
            "value": 13.371780973200124,
            "unit": "iter/sec",
            "range": "stddev: 0.0017080159980795153",
            "extra": "mean: 74.78435385714225 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-warm]",
            "value": 15065.69450323111,
            "unit": "iter/sec",
            "range": "stddev: 0.000005190176001003121",
            "extra": "mean: 66.37596426673406 usec\nrounds: 5653"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-cold]",
            "value": 425.1961872785252,
            "unit": "iter/sec",
            "range": "stddev: 0.0012968859562065365",
            "extra": "mean: 2.3518555196849613 msec\nrounds: 381"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-e2e]",
            "value": 34.059301262495254,
            "unit": "iter/sec",
            "range": "stddev: 0.00052765923020548",
            "extra": "mean: 29.360555352941436 msec\nrounds: 34"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-rich-e2e]",
            "value": 13.430904041653207,
            "unit": "iter/sec",
            "range": "stddev: 0.0013663955782412546",
            "extra": "mean: 74.45515185714261 msec\nrounds: 14"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-warm]",
            "value": 19739.914811477167,
            "unit": "iter/sec",
            "range": "stddev: 0.0000039171043947295366",
            "extra": "mean: 50.65877991624264 usec\nrounds: 3585"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-cold]",
            "value": 443.5677553596805,
            "unit": "iter/sec",
            "range": "stddev: 0.00022823765996796735",
            "extra": "mean: 2.2544470104440286 msec\nrounds: 383"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-e2e]",
            "value": 32.706017709002985,
            "unit": "iter/sec",
            "range": "stddev: 0.0013112590949453846",
            "extra": "mean: 30.5754130294111 msec\nrounds: 34"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-rich-e2e]",
            "value": 12.549564335406263,
            "unit": "iter/sec",
            "range": "stddev: 0.008510633894698147",
            "extra": "mean: 79.68404107692297 msec\nrounds: 13"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-warm]",
            "value": 4078.88994389666,
            "unit": "iter/sec",
            "range": "stddev: 0.00006649025323221953",
            "extra": "mean: 245.16474181813211 usec\nrounds: 1100"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-rich-warm]",
            "value": 806.7261119683142,
            "unit": "iter/sec",
            "range": "stddev: 0.00007346193233558599",
            "extra": "mean: 1.2395780738522533 msec\nrounds: 501"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-e2e]",
            "value": 31.938090917123738,
            "unit": "iter/sec",
            "range": "stddev: 0.0006999851410577401",
            "extra": "mean: 31.310575281249697 msec\nrounds: 32"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-rich-e2e]",
            "value": 12.128914533255136,
            "unit": "iter/sec",
            "range": "stddev: 0.0018486739665119713",
            "extra": "mean: 82.4476087499993 msec\nrounds: 12"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-cold]",
            "value": 135.33674153602362,
            "unit": "iter/sec",
            "range": "stddev: 0.00016955129526001302",
            "extra": "mean: 7.388976479338556 msec\nrounds: 121"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-warm]",
            "value": 6002.634943569832,
            "unit": "iter/sec",
            "range": "stddev: 0.00000919568071112174",
            "extra": "mean: 166.59350591880056 usec\nrounds: 3548"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-e2e]",
            "value": 9.36158052829745,
            "unit": "iter/sec",
            "range": "stddev: 0.002870579008648316",
            "extra": "mean: 106.81956929999998 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-cold]",
            "value": 128.3399058463882,
            "unit": "iter/sec",
            "range": "stddev: 0.002073344917621253",
            "extra": "mean: 7.791808739496144 msec\nrounds: 119"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-warm]",
            "value": 3095.3695958023254,
            "unit": "iter/sec",
            "range": "stddev: 0.000013459383843336748",
            "extra": "mean: 323.0631978023284 usec\nrounds: 2275"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-e2e]",
            "value": 9.44220187691053,
            "unit": "iter/sec",
            "range": "stddev: 0.0010734374229069952",
            "extra": "mean: 105.90750049999968 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-cold]",
            "value": 130.6802950443362,
            "unit": "iter/sec",
            "range": "stddev: 0.00024934417384888654",
            "extra": "mean: 7.652263102564375 msec\nrounds: 117"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-warm]",
            "value": 2578.5413143854953,
            "unit": "iter/sec",
            "range": "stddev: 0.000018191287550521838",
            "extra": "mean: 387.8161635111574 usec\nrounds: 1743"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-e2e]",
            "value": 9.368970212749595,
            "unit": "iter/sec",
            "range": "stddev: 0.0013907464337743383",
            "extra": "mean: 106.73531639999965 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-cold]",
            "value": 132.0906149768113,
            "unit": "iter/sec",
            "range": "stddev: 0.00010464297831687943",
            "extra": "mean: 7.57056055932173 msec\nrounds: 118"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-warm]",
            "value": 2288.6895358113798,
            "unit": "iter/sec",
            "range": "stddev: 0.000017441772856484357",
            "extra": "mean: 436.93125885048573 usec\nrounds: 1723"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-e2e]",
            "value": 9.401636740718,
            "unit": "iter/sec",
            "range": "stddev: 0.0014742537093802599",
            "extra": "mean: 106.3644583999988 msec\nrounds: 10"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_help[cappa-warm]",
            "value": 101.10957825125246,
            "unit": "iter/sec",
            "range": "stddev: 0.0004231176674278907",
            "extra": "mean: 9.890259827956633 msec\nrounds: 93"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_help[cappa-e2e]",
            "value": 6.500627369975436,
            "unit": "iter/sec",
            "range": "stddev: 0.0030872005516651806",
            "extra": "mean: 153.83130628571604 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-warm]",
            "value": 5142.610804878594,
            "unit": "iter/sec",
            "range": "stddev: 0.000010849257004836504",
            "extra": "mean: 194.45375859501934 usec\nrounds: 1338"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-cold]",
            "value": 1324.4503094904965,
            "unit": "iter/sec",
            "range": "stddev: 0.000018271010542768832",
            "extra": "mean: 755.0302135417148 usec\nrounds: 960"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-e2e]",
            "value": 19.5368202069146,
            "unit": "iter/sec",
            "range": "stddev: 0.0009612875263002352",
            "extra": "mean: 51.18540219999943 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-rich-e2e]",
            "value": 15.022318292117099,
            "unit": "iter/sec",
            "range": "stddev: 0.0012977971865448187",
            "extra": "mean: 66.56762162500218 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-warm]",
            "value": 4606.926006602529,
            "unit": "iter/sec",
            "range": "stddev: 0.000015483484992671797",
            "extra": "mean: 217.06448042942853 usec\nrounds: 1303"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-cold]",
            "value": 1273.173557228303,
            "unit": "iter/sec",
            "range": "stddev: 0.000045269610638374714",
            "extra": "mean: 785.4388699188809 usec\nrounds: 984"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-e2e]",
            "value": 18.785464120829257,
            "unit": "iter/sec",
            "range": "stddev: 0.0013089415662352914",
            "extra": "mean: 53.23264804999965 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-rich-e2e]",
            "value": 15.078323498545434,
            "unit": "iter/sec",
            "range": "stddev: 0.0010980449512595339",
            "extra": "mean: 66.32037043750039 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-warm]",
            "value": 4317.971668812164,
            "unit": "iter/sec",
            "range": "stddev: 0.000009939328186034398",
            "extra": "mean: 231.5902179772965 usec\nrounds: 1780"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-cold]",
            "value": 1255.6439981522706,
            "unit": "iter/sec",
            "range": "stddev: 0.00003403649689735284",
            "extra": "mean: 796.404077486564 usec\nrounds: 955"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-e2e]",
            "value": 19.62473258615759,
            "unit": "iter/sec",
            "range": "stddev: 0.0005573075753442259",
            "extra": "mean: 50.956108349998885 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-rich-e2e]",
            "value": 15.052097770461005,
            "unit": "iter/sec",
            "range": "stddev: 0.0007488615451294734",
            "extra": "mean: 66.43592243749907 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-warm]",
            "value": 4503.514256797379,
            "unit": "iter/sec",
            "range": "stddev: 0.000010091039916349911",
            "extra": "mean: 222.04881409904502 usec\nrounds: 1759"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-cold]",
            "value": 1271.2669942863015,
            "unit": "iter/sec",
            "range": "stddev: 0.00003605594938448964",
            "extra": "mean: 786.6168196724144 usec\nrounds: 793"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-e2e]",
            "value": 19.40136938939516,
            "unit": "iter/sec",
            "range": "stddev: 0.001222858818196752",
            "extra": "mean: 51.54275349999793 msec\nrounds: 20"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-rich-e2e]",
            "value": 15.072352310182495,
            "unit": "iter/sec",
            "range": "stddev: 0.000860792358667334",
            "extra": "mean: 66.34664446666534 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-warm]",
            "value": 2959.472956246629,
            "unit": "iter/sec",
            "range": "stddev: 0.000016310960088893266",
            "extra": "mean: 337.89800237548263 usec\nrounds: 421"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-rich-warm]",
            "value": 138.9435224643211,
            "unit": "iter/sec",
            "range": "stddev: 0.00022797447999948892",
            "extra": "mean: 7.197168909092449 msec\nrounds: 44"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-e2e]",
            "value": 18.241033440642145,
            "unit": "iter/sec",
            "range": "stddev: 0.0011267499692667639",
            "extra": "mean: 54.82145533333317 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-rich-e2e]",
            "value": 7.109275041301897,
            "unit": "iter/sec",
            "range": "stddev: 0.0025434637193418497",
            "extra": "mean: 140.66131837499896 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-warm]",
            "value": 75.29463588258292,
            "unit": "iter/sec",
            "range": "stddev: 0.0002614462840929057",
            "extra": "mean: 13.281158588235087 msec\nrounds: 68"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-cold]",
            "value": 56.99813590955196,
            "unit": "iter/sec",
            "range": "stddev: 0.00028351986338557807",
            "extra": "mean: 17.544433410714685 msec\nrounds: 56"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-e2e]",
            "value": 8.70763466163271,
            "unit": "iter/sec",
            "range": "stddev: 0.0016201358149735138",
            "extra": "mean: 114.84174966666514 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-warm]",
            "value": 66.15525087456967,
            "unit": "iter/sec",
            "range": "stddev: 0.00017029682224521182",
            "extra": "mean: 15.115958095238723 msec\nrounds: 63"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-cold]",
            "value": 51.46190999772556,
            "unit": "iter/sec",
            "range": "stddev: 0.0003466481021308742",
            "extra": "mean: 19.431847749999882 msec\nrounds: 52"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-e2e]",
            "value": 8.518406907757285,
            "unit": "iter/sec",
            "range": "stddev: 0.0010483236753352314",
            "extra": "mean: 117.39284244444231 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-warm]",
            "value": 57.33694021329419,
            "unit": "iter/sec",
            "range": "stddev: 0.0002480493669219181",
            "extra": "mean: 17.440763254543867 msec\nrounds: 55"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-cold]",
            "value": 45.458933389570895,
            "unit": "iter/sec",
            "range": "stddev: 0.0005229127222848791",
            "extra": "mean: 21.99787644444421 msec\nrounds: 45"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-e2e]",
            "value": 8.469559389090666,
            "unit": "iter/sec",
            "range": "stddev: 0.0017202190223202232",
            "extra": "mean: 118.06989644444361 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-warm]",
            "value": 63.859272487905514,
            "unit": "iter/sec",
            "range": "stddev: 0.00017793043397771683",
            "extra": "mean: 15.659433016393866 msec\nrounds: 61"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-cold]",
            "value": 49.77247766103529,
            "unit": "iter/sec",
            "range": "stddev: 0.00027693127301951266",
            "extra": "mean: 20.091424960000666 msec\nrounds: 50"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-e2e]",
            "value": 8.494233839894546,
            "unit": "iter/sec",
            "range": "stddev: 0.0011837277758100376",
            "extra": "mean: 117.72692144444363 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_help[cyclopts-warm]",
            "value": 79.11296017437678,
            "unit": "iter/sec",
            "range": "stddev: 0.0005289800785615097",
            "extra": "mean: 12.640154000000134 msec\nrounds: 7"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_help[cyclopts-e2e]",
            "value": 4.2778839711138295,
            "unit": "iter/sec",
            "range": "stddev: 0.002131151012368411",
            "extra": "mean: 233.76043080000386 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-warm]",
            "value": 4296.141635198037,
            "unit": "iter/sec",
            "range": "stddev: 0.00003222467341179222",
            "extra": "mean: 232.76699999996708 usec\nrounds: 5"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-cold]",
            "value": 117.37345679292935,
            "unit": "iter/sec",
            "range": "stddev: 0.0003357703768377375",
            "extra": "mean: 8.519813826086791 msec\nrounds: 115"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-e2e]",
            "value": 4.9955466100723935,
            "unit": "iter/sec",
            "range": "stddev: 0.0019424681494967094",
            "extra": "mean: 200.17829440000128 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-warm]",
            "value": 4715.3984079735965,
            "unit": "iter/sec",
            "range": "stddev: 0.000009845841444455408",
            "extra": "mean: 212.07115782815512 usec\nrounds: 792"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-cold]",
            "value": 114.32345689177212,
            "unit": "iter/sec",
            "range": "stddev: 0.0022944050460631453",
            "extra": "mean: 8.747111285715244 msec\nrounds: 112"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-e2e]",
            "value": 5.02743670795292,
            "unit": "iter/sec",
            "range": "stddev: 0.003124495329405981",
            "extra": "mean: 198.90852099999515 msec\nrounds: 6"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-warm]",
            "value": 4249.437707547133,
            "unit": "iter/sec",
            "range": "stddev: 0.000014481572715306878",
            "extra": "mean: 235.32525214429407 usec\nrounds: 583"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-cold]",
            "value": 110.09456797338687,
            "unit": "iter/sec",
            "range": "stddev: 0.00023446776449936223",
            "extra": "mean: 9.083100269231537 msec\nrounds: 104"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-e2e]",
            "value": 4.987516664739499,
            "unit": "iter/sec",
            "range": "stddev: 0.002156529796195502",
            "extra": "mean: 200.50058320000232 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-warm]",
            "value": 4471.7290615876955,
            "unit": "iter/sec",
            "range": "stddev: 0.000012082196022011718",
            "extra": "mean: 223.62714427178383 usec\nrounds: 707"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-cold]",
            "value": 110.8655383654788,
            "unit": "iter/sec",
            "range": "stddev: 0.0026648582668207113",
            "extra": "mean: 9.019935452831202 msec\nrounds: 106"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-e2e]",
            "value": 4.973264664139429,
            "unit": "iter/sec",
            "range": "stddev: 0.0030754276484971045",
            "extra": "mean: 201.07516239999654 msec\nrounds: 5"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_help[typer-warm]",
            "value": 129.04553837675184,
            "unit": "iter/sec",
            "range": "stddev: 0.0000886555736273053",
            "extra": "mean: 7.749202433333835 msec\nrounds: 30"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_help[typer-e2e]",
            "value": 5.107408620268793,
            "unit": "iter/sec",
            "range": "stddev: 0.003421368455055062",
            "extra": "mean: 195.79400716666603 msec\nrounds: 6"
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
          "id": "d35ed768ddec6e2b104d7c48321086f643f8f27e",
          "message": "Merge pull request #309 from arod19/collection-annotations\n\nfix: Parse frozenset and abstract collection annotations as collections",
          "timestamp": "2027-01-01T19:34:59-05:00",
          "tree_id": "866de7da5fd5c05d3d59780a8888ee2931d76e29",
          "url": "https://github.com/DanCardin/cappa/commit/d35ed768ddec6e2b104d7c48321086f643f8f27e"
        },
        "date": 1798850197217,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/bench_arg_propagation.py::test_bench_parse_no_sub",
            "value": 1980.750535808853,
            "unit": "iter/sec",
            "range": "stddev: 0.00010993575907054436",
            "extra": "mean: 504.8591339098859 usec\nrounds: 463"
          },
          {
            "name": "benchmarks/bench_arg_propagation.py::test_bench_parse_with_sub",
            "value": 1834.106266008508,
            "unit": "iter/sec",
            "range": "stddev: 0.000048183360994442465",
            "extra": "mean: 545.2246789256436 usec\nrounds: 1414"
          },
          {
            "name": "benchmarks/bench_attr_docstring.py::test_bench_parse",
            "value": 1354.8428137953426,
            "unit": "iter/sec",
            "range": "stddev: 0.00003685837825423233",
            "extra": "mean: 738.09300224185 usec\nrounds: 446"
          },
          {
            "name": "benchmarks/bench_attr_docstring.py::test_bench_help",
            "value": 171.20149293351568,
            "unit": "iter/sec",
            "range": "stddev: 0.00010209919210060213",
            "extra": "mean: 5.841070558820066 msec\nrounds: 34"
          },
          {
            "name": "benchmarks/bench_destructured.py::test_bench_parse_defaults",
            "value": 1333.669827747219,
            "unit": "iter/sec",
            "range": "stddev: 0.0000414350016727356",
            "extra": "mean: 749.8107696484066 usec\nrounds: 369"
          },
          {
            "name": "benchmarks/bench_destructured.py::test_bench_parse_full",
            "value": 1111.74067040467,
            "unit": "iter/sec",
            "range": "stddev: 0.00004053044554848111",
            "extra": "mean: 899.4903457440333 usec\nrounds: 940"
          },
          {
            "name": "benchmarks/bench_docstring.py::test_bench_parse",
            "value": 1302.5227629320548,
            "unit": "iter/sec",
            "range": "stddev: 0.00013382094066191603",
            "extra": "mean: 767.7409013174877 usec\nrounds: 304"
          },
          {
            "name": "benchmarks/bench_docstring.py::test_bench_help",
            "value": 161.62163962795643,
            "unit": "iter/sec",
            "range": "stddev: 0.001507131340471168",
            "extra": "mean: 6.187290280570978 msec\nrounds: 139"
          },
          {
            "name": "benchmarks/bench_explicit_parsers.py::test_bench_parse",
            "value": 1582.527188040081,
            "unit": "iter/sec",
            "range": "stddev: 0.00008208916427939192",
            "extra": "mean: 631.9006760562984 usec\nrounds: 639"
          },
          {
            "name": "benchmarks/bench_explicit_parsers.py::test_bench_parse_argparse",
            "value": 1834.8681835836342,
            "unit": "iter/sec",
            "range": "stddev: 0.00008118132684027756",
            "extra": "mean: 544.9982777765134 usec\nrounds: 846"
          },
          {
            "name": "benchmarks/bench_function_command.py::test_bench_invoke",
            "value": 1836.534010680399,
            "unit": "iter/sec",
            "range": "stddev: 0.00006059198329577515",
            "extra": "mean: 544.5039374084447 usec\nrounds: 687"
          },
          {
            "name": "benchmarks/bench_function_command.py::test_bench_invoke_argparse",
            "value": 1957.1668114543613,
            "unit": "iter/sec",
            "range": "stddev: 0.00006562483241371285",
            "extra": "mean: 510.942651463063 usec\nrounds: 1162"
          },
          {
            "name": "benchmarks/bench_many_options.py::test_bench_parse",
            "value": 1168.3245012358939,
            "unit": "iter/sec",
            "range": "stddev: 0.00008607950432267364",
            "extra": "mean: 855.9265845594829 usec\nrounds: 544"
          },
          {
            "name": "benchmarks/bench_many_options.py::test_bench_parse_argparse",
            "value": 1302.2202924914868,
            "unit": "iter/sec",
            "range": "stddev: 0.00007014036266082646",
            "extra": "mean: 767.9192266976115 usec\nrounds: 869"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_parse",
            "value": 3574.12286305517,
            "unit": "iter/sec",
            "range": "stddev: 0.000049676241140330363",
            "extra": "mean: 279.7889267704685 usec\nrounds: 833"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_invoke",
            "value": 3232.0786754022456,
            "unit": "iter/sec",
            "range": "stddev: 0.000016462710835505613",
            "extra": "mean: 309.39840902095176 usec\nrounds: 1951"
          },
          {
            "name": "benchmarks/bench_simple.py::test_bench_parse_argparse",
            "value": 4225.306878069786,
            "unit": "iter/sec",
            "range": "stddev: 0.0004582861369555701",
            "extra": "mean: 236.66920033434877 usec\nrounds: 2396"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_shallow",
            "value": 2234.1559685094817,
            "unit": "iter/sec",
            "range": "stddev: 0.000022880706101934082",
            "extra": "mean: 447.5963245606127 usec\nrounds: 456"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_deep",
            "value": 1823.7187508786703,
            "unit": "iter/sec",
            "range": "stddev: 0.00003335873550453995",
            "extra": "mean: 548.3301630353905 usec\nrounds: 1331"
          },
          {
            "name": "benchmarks/bench_subcommands_deep.py::test_bench_parse_argparse_deep",
            "value": 1264.9848425226437,
            "unit": "iter/sec",
            "range": "stddev: 0.0000779863939565715",
            "extra": "mean: 790.5233061969274 usec\nrounds: 823"
          },
          {
            "name": "benchmarks/bench_value_from.py::test_bench_parse_explicit",
            "value": 2331.0644899489916,
            "unit": "iter/sec",
            "range": "stddev: 0.000011038807972679954",
            "extra": "mean: 428.9885605103452 usec\nrounds: 785"
          },
          {
            "name": "benchmarks/bench_value_from.py::test_bench_parse_value_from",
            "value": 2495.0131260821618,
            "unit": "iter/sec",
            "range": "stddev: 0.000015742375001413903",
            "extra": "mean: 400.79949461839806 usec\nrounds: 1858"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-warm]",
            "value": 53608.428053315685,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015921095974384738",
            "extra": "mean: 18.653783300742575 usec\nrounds: 9174"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-cold]",
            "value": 928.881260924674,
            "unit": "iter/sec",
            "range": "stddev: 0.0008880569090450193",
            "extra": "mean: 1.0765638645832183 msec\nrounds: 672"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-e2e]",
            "value": 50.74202237394845,
            "unit": "iter/sec",
            "range": "stddev: 0.00146950747222313",
            "extra": "mean: 19.707531415094163 msec\nrounds: 53"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_status[argparse-rich-e2e]",
            "value": 18.28384931915546,
            "unit": "iter/sec",
            "range": "stddev: 0.010760817743013155",
            "extra": "mean: 54.69307816665984 msec\nrounds: 18"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-warm]",
            "value": 46230.301360984835,
            "unit": "iter/sec",
            "range": "stddev: 0.000002764332913822204",
            "extra": "mean: 21.63083455138215 usec\nrounds: 6570"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-cold]",
            "value": 887.7960476827341,
            "unit": "iter/sec",
            "range": "stddev: 0.0010110567811333507",
            "extra": "mean: 1.1263848297254007 msec\nrounds: 693"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-e2e]",
            "value": 54.183909814195715,
            "unit": "iter/sec",
            "range": "stddev: 0.0007824031847400986",
            "extra": "mean: 18.455663377359464 msec\nrounds: 53"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_commit[argparse-rich-e2e]",
            "value": 21.34141848704533,
            "unit": "iter/sec",
            "range": "stddev: 0.0016460554044888415",
            "extra": "mean: 46.85724149999777 msec\nrounds: 22"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-warm]",
            "value": 30365.84761840053,
            "unit": "iter/sec",
            "range": "stddev: 0.00000289016431889214",
            "extra": "mean: 32.93173345815115 usec\nrounds: 5864"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-cold]",
            "value": 921.9001809897112,
            "unit": "iter/sec",
            "range": "stddev: 0.00013650290782327962",
            "extra": "mean: 1.0847161337211633 msec\nrounds: 688"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-e2e]",
            "value": 52.56642701105858,
            "unit": "iter/sec",
            "range": "stddev: 0.0020598520355520375",
            "extra": "mean: 19.02354900000387 msec\nrounds: 53"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_log[argparse-rich-e2e]",
            "value": 21.479162615332477,
            "unit": "iter/sec",
            "range": "stddev: 0.003194935924821799",
            "extra": "mean: 46.556749809518635 msec\nrounds: 21"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-warm]",
            "value": 41977.32410208633,
            "unit": "iter/sec",
            "range": "stddev: 0.0000013740926198832482",
            "extra": "mean: 23.82238557103021 usec\nrounds: 4990"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-cold]",
            "value": 919.1901916985091,
            "unit": "iter/sec",
            "range": "stddev: 0.0009403297597230753",
            "extra": "mean: 1.0879141324954393 msec\nrounds: 717"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-e2e]",
            "value": 53.844864237760916,
            "unit": "iter/sec",
            "range": "stddev: 0.00040855792660942074",
            "extra": "mean: 18.5718733653842 msec\nrounds: 52"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_clone[argparse-rich-e2e]",
            "value": 21.944350118457738,
            "unit": "iter/sec",
            "range": "stddev: 0.001198988486986788",
            "extra": "mean: 45.56981613043461 msec\nrounds: 23"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-warm]",
            "value": 8980.274726128735,
            "unit": "iter/sec",
            "range": "stddev: 0.000025550723044178855",
            "extra": "mean: 111.35516790933248 usec\nrounds: 1608"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-rich-warm]",
            "value": 1550.7830081366947,
            "unit": "iter/sec",
            "range": "stddev: 0.0008150466417097823",
            "extra": "mean: 644.8355409836 usec\nrounds: 854"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-e2e]",
            "value": 50.70446825937193,
            "unit": "iter/sec",
            "range": "stddev: 0.0005718632767229546",
            "extra": "mean: 19.72212773999786 msec\nrounds: 50"
          },
          {
            "name": "benchmarks/comparison/bench_argparse.py::test_bench_help[argparse-rich-e2e]",
            "value": 19.582343360785423,
            "unit": "iter/sec",
            "range": "stddev: 0.002839878070771768",
            "extra": "mean: 51.066411285717095 msec\nrounds: 21"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-cold]",
            "value": 291.18384874141856,
            "unit": "iter/sec",
            "range": "stddev: 0.00020883584301552207",
            "extra": "mean: 3.4342564133357376 msec\nrounds: 225"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-warm]",
            "value": 12274.098389728853,
            "unit": "iter/sec",
            "range": "stddev: 0.000007520680872523681",
            "extra": "mean: 81.47237933474729 usec\nrounds: 5739"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_status[cappa-e2e]",
            "value": 15.794711929517762,
            "unit": "iter/sec",
            "range": "stddev: 0.001661213649454163",
            "extra": "mean: 63.31232911764359 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-cold]",
            "value": 283.18510004829903,
            "unit": "iter/sec",
            "range": "stddev: 0.00013921119285085297",
            "extra": "mean: 3.5312592358476613 msec\nrounds: 212"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-warm]",
            "value": 6791.907830351189,
            "unit": "iter/sec",
            "range": "stddev: 0.000013446596597343654",
            "extra": "mean: 147.23403570514782 usec\nrounds: 3669"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_commit[cappa-e2e]",
            "value": 16.003099292501304,
            "unit": "iter/sec",
            "range": "stddev: 0.0016689496132001156",
            "extra": "mean: 62.48789573333322 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-cold]",
            "value": 269.2158472992726,
            "unit": "iter/sec",
            "range": "stddev: 0.0005599313236828703",
            "extra": "mean: 3.714491587444904 msec\nrounds: 223"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-warm]",
            "value": 5601.609175522987,
            "unit": "iter/sec",
            "range": "stddev: 0.000006355526422866596",
            "extra": "mean: 178.52013031713093 usec\nrounds: 2962"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_log[cappa-e2e]",
            "value": 15.61557932766734,
            "unit": "iter/sec",
            "range": "stddev: 0.0019279609815188174",
            "extra": "mean: 64.03861035294553 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-cold]",
            "value": 281.0129577811247,
            "unit": "iter/sec",
            "range": "stddev: 0.0003930178945617525",
            "extra": "mean: 3.5585547652179073 msec\nrounds: 230"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-warm]",
            "value": 5154.428122873322,
            "unit": "iter/sec",
            "range": "stddev: 0.00001021302604156071",
            "extra": "mean: 194.00794349277936 usec\nrounds: 2920"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_clone[cappa-e2e]",
            "value": 15.316749639225074,
            "unit": "iter/sec",
            "range": "stddev: 0.0028148987159351646",
            "extra": "mean: 65.28800323529956 msec\nrounds: 17"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_help[cappa-warm]",
            "value": 196.89794419190756,
            "unit": "iter/sec",
            "range": "stddev: 0.00009304870927937613",
            "extra": "mean: 5.078773189350037 msec\nrounds: 169"
          },
          {
            "name": "benchmarks/comparison/bench_cappa.py::test_bench_help[cappa-e2e]",
            "value": 10.92791224562287,
            "unit": "iter/sec",
            "range": "stddev: 0.004871670495428518",
            "extra": "mean: 91.50878754544775 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-warm]",
            "value": 10489.926363255028,
            "unit": "iter/sec",
            "range": "stddev: 0.0000033722698955516476",
            "extra": "mean: 95.32955383775445 usec\nrounds: 1811"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-cold]",
            "value": 2563.4734566740703,
            "unit": "iter/sec",
            "range": "stddev: 0.00005431971508146135",
            "extra": "mean: 390.0957107226813 usec\nrounds: 1604"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-e2e]",
            "value": 30.050318083790252,
            "unit": "iter/sec",
            "range": "stddev: 0.0019858431869634384",
            "extra": "mean: 33.27751796875056 msec\nrounds: 32"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_status[click-rich-e2e]",
            "value": 25.192149441811278,
            "unit": "iter/sec",
            "range": "stddev: 0.0012764001771443866",
            "extra": "mean: 39.694905840003685 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-warm]",
            "value": 9321.5798472962,
            "unit": "iter/sec",
            "range": "stddev: 0.00000502697793521237",
            "extra": "mean: 107.27795249107459 usec\nrounds: 2147"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-cold]",
            "value": 2531.448514553402,
            "unit": "iter/sec",
            "range": "stddev: 0.000015018045463298784",
            "extra": "mean: 395.0307479101229 usec\nrounds: 1555"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-e2e]",
            "value": 30.879462659806194,
            "unit": "iter/sec",
            "range": "stddev: 0.0011941518895235007",
            "extra": "mean: 32.383983199993814 msec\nrounds: 30"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_commit[click-rich-e2e]",
            "value": 25.003538375733136,
            "unit": "iter/sec",
            "range": "stddev: 0.0011868632178573277",
            "extra": "mean: 39.99433940000017 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-warm]",
            "value": 8456.516286457365,
            "unit": "iter/sec",
            "range": "stddev: 0.000003396490192433782",
            "extra": "mean: 118.25200426816934 usec\nrounds: 2577"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-cold]",
            "value": 2506.3913339631345,
            "unit": "iter/sec",
            "range": "stddev: 0.000012904150618201326",
            "extra": "mean: 398.97999424486864 usec\nrounds: 1564"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-e2e]",
            "value": 32.03569134815108,
            "unit": "iter/sec",
            "range": "stddev: 0.000719759935535887",
            "extra": "mean: 31.21518400000799 msec\nrounds: 33"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_log[click-rich-e2e]",
            "value": 25.24092235745495,
            "unit": "iter/sec",
            "range": "stddev: 0.0007986689482948564",
            "extra": "mean: 39.618203560007714 msec\nrounds: 25"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-warm]",
            "value": 8780.710535069822,
            "unit": "iter/sec",
            "range": "stddev: 0.000014885678710585792",
            "extra": "mean: 113.88600000034602 usec\nrounds: 2680"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-cold]",
            "value": 2593.6188538478796,
            "unit": "iter/sec",
            "range": "stddev: 0.000011045630402367018",
            "extra": "mean: 385.5616635869242 usec\nrounds: 1299"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-e2e]",
            "value": 32.46595061951974,
            "unit": "iter/sec",
            "range": "stddev: 0.0004135965077588244",
            "extra": "mean: 30.801500677413177 msec\nrounds: 31"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_clone[click-rich-e2e]",
            "value": 25.145516864309812,
            "unit": "iter/sec",
            "range": "stddev: 0.0008344433962730313",
            "extra": "mean: 39.7685203846156 msec\nrounds: 26"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-warm]",
            "value": 6678.983746405995,
            "unit": "iter/sec",
            "range": "stddev: 0.000006125881156457654",
            "extra": "mean: 149.72337678439578 usec\nrounds: 560"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-rich-warm]",
            "value": 247.15660107761136,
            "unit": "iter/sec",
            "range": "stddev: 0.0008374540891361793",
            "extra": "mean: 4.046017770271824 msec\nrounds: 74"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-e2e]",
            "value": 29.61096360427098,
            "unit": "iter/sec",
            "range": "stddev: 0.0005557501349611688",
            "extra": "mean: 33.77127517240822 msec\nrounds: 29"
          },
          {
            "name": "benchmarks/comparison/bench_click.py::test_bench_help[click-rich-e2e]",
            "value": 12.151008978378483,
            "unit": "iter/sec",
            "range": "stddev: 0.0022683735003466944",
            "extra": "mean: 82.2976924615397 msec\nrounds: 13"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-warm]",
            "value": 157.60333465227367,
            "unit": "iter/sec",
            "range": "stddev: 0.0001776627144681446",
            "extra": "mean: 6.345043410447746 msec\nrounds: 134"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-cold]",
            "value": 119.72048996708426,
            "unit": "iter/sec",
            "range": "stddev: 0.000948295442731598",
            "extra": "mean: 8.352789069564768 msec\nrounds: 115"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_status[cyclopts-e2e]",
            "value": 14.866408340829818,
            "unit": "iter/sec",
            "range": "stddev: 0.0035845665582680927",
            "extra": "mean: 67.26574281250919 msec\nrounds: 16"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-warm]",
            "value": 138.57071559851187,
            "unit": "iter/sec",
            "range": "stddev: 0.00018308619261083112",
            "extra": "mean: 7.216531975611297 msec\nrounds: 123"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-cold]",
            "value": 108.56003539140387,
            "unit": "iter/sec",
            "range": "stddev: 0.0017858836286855594",
            "extra": "mean: 9.211492943923481 msec\nrounds: 107"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_commit[cyclopts-e2e]",
            "value": 13.99602036410542,
            "unit": "iter/sec",
            "range": "stddev: 0.007177908415064107",
            "extra": "mean: 71.44888146666517 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-warm]",
            "value": 118.49800216245892,
            "unit": "iter/sec",
            "range": "stddev: 0.00022623965683978207",
            "extra": "mean: 8.438960841120474 msec\nrounds: 107"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-cold]",
            "value": 94.76780192188244,
            "unit": "iter/sec",
            "range": "stddev: 0.0003622882767003671",
            "extra": "mean: 10.552107147365357 msec\nrounds: 95"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_log[cyclopts-e2e]",
            "value": 14.291156153818743,
            "unit": "iter/sec",
            "range": "stddev: 0.003233501297422483",
            "extra": "mean: 69.97334499999776 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-warm]",
            "value": 132.096866284038,
            "unit": "iter/sec",
            "range": "stddev: 0.00024293113644039115",
            "extra": "mean: 7.5702022926855435 msec\nrounds: 123"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-cold]",
            "value": 104.7378595158375,
            "unit": "iter/sec",
            "range": "stddev: 0.0002589977775508196",
            "extra": "mean: 9.54764594791809 msec\nrounds: 96"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_clone[cyclopts-e2e]",
            "value": 14.726555578286039,
            "unit": "iter/sec",
            "range": "stddev: 0.001559439959619434",
            "extra": "mean: 67.90454120001262 msec\nrounds: 15"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_help[cyclopts-warm]",
            "value": 153.42267079699178,
            "unit": "iter/sec",
            "range": "stddev: 0.0004259778524100148",
            "extra": "mean: 6.517941545439498 msec\nrounds: 11"
          },
          {
            "name": "benchmarks/comparison/bench_cyclopts.py::test_bench_help[cyclopts-e2e]",
            "value": 6.520339739726562,
            "unit": "iter/sec",
            "range": "stddev: 0.004066409015940482",
            "extra": "mean: 153.366241625001 msec\nrounds: 8"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-warm]",
            "value": 8677.617821094129,
            "unit": "iter/sec",
            "range": "stddev: 0.000023999637122647353",
            "extra": "mean: 115.23899999019704 usec\nrounds: 5"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-cold]",
            "value": 260.2088344099698,
            "unit": "iter/sec",
            "range": "stddev: 0.00004377979640165649",
            "extra": "mean: 3.843067059070172 msec\nrounds: 237"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_status[typer-e2e]",
            "value": 8.346966387161777,
            "unit": "iter/sec",
            "range": "stddev: 0.0029719160806980743",
            "extra": "mean: 119.80400466666197 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-warm]",
            "value": 9644.891331822233,
            "unit": "iter/sec",
            "range": "stddev: 0.000004514911676601125",
            "extra": "mean: 103.68183171754487 usec\nrounds: 1135"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-cold]",
            "value": 249.2767621749189,
            "unit": "iter/sec",
            "range": "stddev: 0.0018972719412469015",
            "extra": "mean: 4.01160537899756 msec\nrounds: 219"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_commit[typer-e2e]",
            "value": 8.602713592947728,
            "unit": "iter/sec",
            "range": "stddev: 0.002123719909031718",
            "extra": "mean: 116.2423913333315 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-warm]",
            "value": 8676.622927314382,
            "unit": "iter/sec",
            "range": "stddev: 0.000003932792621692705",
            "extra": "mean: 115.2522137215341 usec\nrounds: 889"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-cold]",
            "value": 240.11512717029828,
            "unit": "iter/sec",
            "range": "stddev: 0.0016723384542398567",
            "extra": "mean: 4.164668889398059 msec\nrounds: 217"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_log[typer-e2e]",
            "value": 8.467646084917282,
            "unit": "iter/sec",
            "range": "stddev: 0.003067055838297118",
            "extra": "mean: 118.09657488888409 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-warm]",
            "value": 9068.074552602,
            "unit": "iter/sec",
            "range": "stddev: 0.000007739871482683715",
            "extra": "mean: 110.27699366598824 usec\nrounds: 1105"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-cold]",
            "value": 248.0261118701612,
            "unit": "iter/sec",
            "range": "stddev: 0.0015333709165133197",
            "extra": "mean: 4.031833553571523 msec\nrounds: 224"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_clone[typer-e2e]",
            "value": 8.256703396620438,
            "unit": "iter/sec",
            "range": "stddev: 0.010925934209259112",
            "extra": "mean: 121.11371233334012 msec\nrounds: 9"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_help[typer-warm]",
            "value": 253.8021838675668,
            "unit": "iter/sec",
            "range": "stddev: 0.00008274829900482115",
            "extra": "mean: 3.9400764199956484 msec\nrounds: 50"
          },
          {
            "name": "benchmarks/comparison/bench_typer.py::test_bench_help[typer-e2e]",
            "value": 8.445320868566125,
            "unit": "iter/sec",
            "range": "stddev: 0.0051157127017033436",
            "extra": "mean: 118.40876333332062 msec\nrounds: 9"
          }
        ]
      }
    ]
  }
}