# COMBINE PROJECT NLP - NO TITLE YET

### Run Locally
1. Make sure nodejs LTS installed on your system
2. Clone the project
3. Open terminal inside project folder
4. Install module dependencies
  ```bash
  npm install
  ```
5. Run project locally
  ```bash
  npm run dev
  ```

# Form Items And Components

## CustomButton

* Snippet

```ts
import {
  CustomButton,
} from "../_components";
import { GiButtonFinger } from "react-icons/gi";

export const Demo = () => {
  const onCustomButtonClick = () => console.log('custom button clicked');

  return (
    <div>
      <CustomButton
        block
        size='middle'
        shape='default'
        loading={false}
        disabled={false}
        htmlType='button'
        colorType='success'
        children='Custom Button'
        icon={<GiButtonFinger />}
        iconPosition="end"
        tooltipTitle="Custom Button"
        tooltipPlacement='top'
        onClick={onCustomButtonClick}
        style={{ backgroundColor: 'cyan' }}
      />
    </div>
  );
};
```

* Properties

| Property | Description | Type | Default
| ------ | ------ | ------ | ------ |
| block | Option to fit button width to its parent width  | boolean | false |
| size | Set the size of button  | `large` / `middle` / `small` | `middle` |
| shape | Can be used to set button shape  | `default` / `circle` / `round` | `default` |
| loading | Set the loading status of button  | boolean | false |
| disabled | Disabled state of button  | boolean | false |
| htmlType | Set the original html type of button | `submit` / `reset` / `button` | `button` |
| colorType | Set the background color of the button | `active` / `success` / `warning` / `error` / `info` / `default` | `default` |
| children | Set the text inside the button | string / `ReactNode` | - |
| icon | Set the icon component of button | `ReactNode` | - |
| iconPosition | Set the icon position inside the button | `start` / `end` | `start` |
| tooltipTitle | The text shown in the tooltip | string / ReactNode / () => ReactNode | - |
| tooltipPlacement | The position of the tooltip relative to the target | `top` / `left` / `right` /  `bottom` / `topLeft` / `topRight` / `bottomLeft` / `bottomRight` / `leftTop` / `leftBottom` / `rightTop` / `rightBottom` | `top` |
| onClick | Set the handler to handle click event | (event: React.MouseEvent<HTMLElement, MouseEvent>) => void | - |
| style | Semantic DOM style | Record<SemanticDOM, CSSProperties> | - |

* Usage Inside Form

```ts
import { useState } from "react";

import { Form } from "antd";
import {
  CustomButton,
  FormWrapper,
} from "../_components";

export const Demo = () => {
  const [form] = Form.useForm();

  const [isFormSubmitted, setIsFormSubmitted] = useState<boolean>(false);
  const onSubmitClick = () => setIsFormSubmitted(true);

  const onFinishForm = (values: any) => {
    console.log(values);
  };

  return (
    <FormWrapper form={form} onFinishForm={onFinishForm}>
      
      {/* Rest of form item components */}

      <div style={{ marginTop: 16 }}>
        <CustomButton htmlType="submit" children='Submit' colorType="success" onClick={onSubmitClick} />
      </div>
    </FormWrapper>
  );
};
```

## FormWrapper

* Snippet

```ts
import { useState } from "react";

import { Form } from "antd";
import {
  CustomButton,
  FormWrapper,
} from "../_components";

export const Demo = () => {
  const [form] = Form.useForm();

  const [isFormSubmitted, setIsFormSubmitted] = useState<boolean>(false);
  const onSubmitClick = () => setIsFormSubmitted(true);

  const onFinishForm = (values: any) => {
    console.log(values);
  };

  return (
    <FormWrapper form={form} onFinishForm={onFinishForm} disabled={true}>
      
      {/* Rest of form item components */}

      <div style={{ marginTop: 16 }}>
        <CustomButton htmlType="submit" children='Submit' colorType="success" onClick={onSubmitClick} />
      </div>
    </FormWrapper>
  );
};
```

* Properties

| Property | Description | Type | Default
| ------ | ------ | ------ | ------ |
| form | Form control instance created by Form.useForm() | FormInstance | - |
| onFinishForm | Trigger after submitting the form and verifying data successfully | function(values) | - |
| disabled | Set form component disable | boolean | false |

## FormItemBasicInput

* Snippet

```ts
import { useState } from "react";

import { Form } from "antd";
import {
  CustomButton,
  FormItemBasicInput,
  FormWrapper,
} from "../_components";

export const Demo = () => {
  const [form] = Form.useForm();

  const [isFormSubmitted, setIsFormSubmitted] = useState<boolean>(false);
  const onSubmitClick = () => setIsFormSubmitted(true);

  const onFinishForm = (values: any) => {
    console.log(values);
  };

  return (
    <FormWrapper form={form} onFinishForm={onFinishForm} disabled={true}>

      <FormItemBasicInput
        size="large"
        disabled={true}
        name='basicInput'
        label="Basic Input"
        isRulesRequired={true}
        help="Show the error response from back end if any"
      />

      <div style={{ marginTop: 16 }}>
        <CustomButton htmlType="submit" children='Submit' colorType="success" onClick={onSubmitClick} />
      </div>
    </FormWrapper>
  );
};
```

* Properties

| Property | Description | Type | Default
| ------ | ------ | ------ | ------ |
| name | Field name, support array. | NamePath | - |
| label | Label text. | string / ReactNode | - |
| size | Set field component size. | `small` / `middle` / `large` | `middle` |
| isRulesRequired | Display required style. It will be generated by the validation rule. | boolean | true |
| disabled | Set form component disable. | boolean | false |
| help | The prompt message. If not provided, the prompt message will be generated by the validation rule. | string / ReactNode | - |

* Submitted Form Value

```json
{
  "basicInput": "basic input set value as string"
}
```

## FormItemEmailInput

* Snippet

```ts
import { useState } from "react";

import { Form } from "antd";
import {
  FormWrapper,
  CustomButton,
  FormItemEmailInput,
} from "../_components";

export const Demo = () => {
  const [form] = Form.useForm();

  const [isFormSubmitted, setIsFormSubmitted] = useState<boolean>(false);
  const onSubmitClick = () => setIsFormSubmitted(true);

  const onFinishForm = (values: any) => {
    console.log(values);
  };

  return (
    <FormWrapper form={form} onFinishForm={onFinishForm} disabled={true}>

      <FormItemEmailInput 
        size="large"
        disabled={true}
        isRulesRequired={true}
        help="Show the error response from back end if any"
      />

      <div style={{ marginTop: 16 }}>
        <CustomButton htmlType="submit" children='Submit' colorType="success" onClick={onSubmitClick} />
      </div>
    </FormWrapper>
  );
};
```

* Properties

| Property | Description | Type | Default
| ------ | ------ | ------ | ------ |
| size | Set field component size. | `small` / `middle` / `large` | `middle` |
| isRulesRequired | Display required style. It will be generated by the validation rule. | boolean | true |
| disabled | Set form component disable. | boolean | false |
| help | The prompt message. If not provided, the prompt message will be generated by the validation rule. | string / ReactNode | - |

* Submitted Form Value

```json
{
  "email": "some.other@nail.com"
}
```

## FormItemIDCardInput

* Snippet

```ts
import { useState } from "react";

import { Form } from "antd";
import {
  FormWrapper,
  CustomButton,
  FormItemIDCardInput,
} from "../_components";

export const Demo = () => {
  const [form] = Form.useForm();

  const [isFormSubmitted, setIsFormSubmitted] = useState<boolean>(false);
  const onSubmitClick = () => setIsFormSubmitted(true);

  const onFinishForm = (values: any) => {
    console.log(values);
  };

  return (
    <FormWrapper form={form} onFinishForm={onFinishForm} disabled={true}>

      <FormItemIDCardInput 
        size="large"
        disabled={true}
        isRulesRequired={true}
        help="Show the error response from back end if any"
      />

      <div style={{ marginTop: 16 }}>
        <CustomButton htmlType="submit" children='Submit' colorType="success" onClick={onSubmitClick} />
      </div>
    </FormWrapper>
  );
};
```

* Properties

| Property | Description | Type | Default
| ------ | ------ | ------ | ------ |
| size | Set field component size. | `small` / `middle` / `large` | `middle` |
| isRulesRequired | Display required style. It will be generated by the validation rule. | boolean | true |
| disabled | Set form component disable. | boolean | false |
| help | The prompt message. If not provided, the prompt message will be generated by the validation rule. | string / ReactNode | - |

* Submitted Form Value

```json
{
  "idCardNumber": "8907654323123456"
}
```

## FormItemURLInput

* Snippet

```ts
import { useState } from "react";

import { Form } from "antd";
import {
  FormWrapper,
  CustomButton,
  FormItemURLInput,
} from "../_components";

export const Demo = () => {
  const [form] = Form.useForm();

  const [isFormSubmitted, setIsFormSubmitted] = useState<boolean>(false);
  const onSubmitClick = () => setIsFormSubmitted(true);

  const onFinishForm = (values: any) => {
    console.log(values);
  };

  return (
    <FormWrapper form={form} onFinishForm={onFinishForm} disabled={true}>

      <FormItemURLInput 
        size="large"
        disabled={true}
        isRulesRequired={true}
        help="Show the error response from back end if any"
      />

      <div style={{ marginTop: 16 }}>
        <CustomButton htmlType="submit" children='Submit' colorType="success" onClick={onSubmitClick} />
      </div>
    </FormWrapper>
  );
};
```

* Properties

| Property | Description | Type | Default
| ------ | ------ | ------ | ------ |
| size | Set field component size. | `small` / `middle` / `large` | `middle` |
| isRulesRequired | Display required style. It will be generated by the validation rule. | boolean | true |
| disabled | Set form component disable. | boolean | false |
| help | The prompt message. If not provided, the prompt message will be generated by the validation rule. | string / ReactNode | - |

* Submitted Form Value

```json
{
  "url": "https://www.youtube.com/watch?v=LLshjFDzJw8&ab_channel=SUMERIAN"
}
```

## FormItemCurrencyInput

* Snippet

```ts
import { useState } from "react";

import { Form } from "antd";
import {
  FormWrapper,
  CustomButton,
  FormItemCurrencyInput,
} from "../_components";

export const Demo = () => {
  const [form] = Form.useForm();

  const [isFormSubmitted, setIsFormSubmitted] = useState<boolean>(false);
  const onSubmitClick = () => setIsFormSubmitted(true);

  const onFinishForm = (values: any) => {
    console.log(values);
  };

  return (
    <FormWrapper form={form} onFinishForm={onFinishForm} disabled={true}>

      <FormItemCurrencyInput
        name='price' 
        label="Price" 
        size="large"
        disabled={true}
        currencyCode="GBP"
        isRulesRequired={true}
        help="Show the error response from back end if any"
      />

      <div style={{ marginTop: 16 }}>
        <CustomButton htmlType="submit" children='Submit' colorType="success" onClick={onSubmitClick} />
      </div>
    </FormWrapper>
  );
};
```

* Properties

| Property | Description | Type | Default
| ------ | ------ | ------ | ------ |
| name | Field name, support array. | NamePath | - |
| label | Label text. | string / ReactNode | - |
| size | Set field component size. | `small` / `middle` / `large` | `middle` |
| isRulesRequired | Display required style. It will be generated by the validation rule. | boolean | true |
| disabled | Set form component disable. | boolean | false |
| help | The prompt message. If not provided, the prompt message will be generated by the validation rule. | string / ReactNode | - |
| currencyCode | ISO currency code | `GBP` / `USD` / `EUR` / `BRL` / `RUB` / `CNY` / `JPY` / `KRW` / `AED` / `INR` / `THB` / `IDR` / `MYR` / `VND` / `PLN` / `TRY` / `SEK` | `USD` |

* Currency Data

See `currencyData.json` file.  Feel free to add or change the data. 

* Submitted Form Value

```json
{
  "price": {
    "plainCurrency": 4509865.67,
    "formattedCurrency": "£ 4,509,865.67"
  }
}
```

* Show value in editing mode

```ts
formInstance.setFieldValue([FORM_NAME], { plainCurrency: 4509865.67 });
// or
formInstance.setFieldsValue({
  [FORM_NAME]: {
    plainCurrency: 4509865.67,
  },
  // rest of field value
});
```

## FormItemNumberInput

* Snippet

```ts
import { useState } from "react";

import { Form } from "antd";
import {
  FormWrapper,
  CustomButton,
  FormItemNumberInput,
} from "../_components";

export const Demo = () => {
  const [form] = Form.useForm();

  const [isFormSubmitted, setIsFormSubmitted] = useState<boolean>(false);
  const onSubmitClick = () => setIsFormSubmitted(true);

  const onFinishForm = (values: any) => {
    console.log(values);
  };

  return (
    <FormWrapper form={form} onFinishForm={onFinishForm} disabled={true}>

      <FormItemNumberInput
        name='stock'
        label="Stock"
        size="large"
        disabled={true}
        controlType="combine"
        minimumNumberAllowed={0}
        maximumNumberAllowed={5}
        help="Show the error response from back end if any"
      />

      <div style={{ marginTop: 16 }}>
        <CustomButton htmlType="submit" children='Submit' colorType="success" onClick={onSubmitClick} />
      </div>
    </FormWrapper>
  );
};
```

* Properties

| Property | Description | Type | Default
| ------ | ------ | ------ | ------ |
| name | Field name, support array. | NamePath | - |
| label | Label text. | string / ReactNode | - |
| size | Set field component size. | `small` / `middle` / `large` | `middle` |
| disabled | Set form component disable. | boolean | false |
| help | The prompt message. If not provided, the prompt message will be generated by the validation rule. | string / ReactNode | - |
| controlType | The control button of the input field. | `basic` / `seperate` / `combine` | `basic` |
| minimumNumberAllowed | Minimum number allowed. If set to undefined, the value can be a negative number | number | undefined |
| maximumNumberAllowed | Maximum number allowed. If set to undefined, the value can be unlimited number | number | undefined |

* Submitted Form Value

```json
{
  "stock": 5
}
```

* Show value in editing mode

```ts
formInstance.setFieldValue([FORM_NAME], 5);
// or
formInstance.setFieldsValue({
  [FORM_NAME]: 5,
  // rest of field value
});
```

## FormItemPhoneNumber

* Snippet

```ts
import { useState } from "react";

import { Form } from "antd";
import {
  CustomButton,
  FormItemPhoneNumber,
  FormWrapper,
} from "../_components";

import { replaceUndefinedWithEmptyString } from "../_utils";

export const Demo = () => {
  const [form] = Form.useForm();

  const [isFormSubmitted, setIsFormSubmitted] = useState<boolean>(false);
  const onSubmitClick = () => setIsFormSubmitted(true);

  const onFinishForm = (values: any) => {
    const temp = replaceUndefinedWithEmptyString(values);
    console.log(temp);
  };

  return (
    <FormWrapper form={form} onFinishForm={onFinishForm}>

      <FormItemPhoneNumber size="middle" disabled={true} isRulesRequired={true} />

      <div style={{ marginTop: 16 }}>
        <CustomButton htmlType="submit" children='Submit' colorType="success" onClick={onSubmitClick} />
      </div>
    </FormWrapper>
  );
};
```

* Properties

| Property | Description | Type | Default
| ------ | ------ | ------ | ------ |
| size | Set field component size | `small` / `middle` / `large` | `middle` |
| isRulesRequired | Display required style. It will be generated by the validation rule | boolean | true |
| disabled | Set form component disable | boolean | false |

* Phone Code Data

See `phoneCodeData.json` file.  The object property are associated with select search in country code field. 

* Phone Code Data Properties

| Property | Description | Type | Default
| ------ | ------ | ------ | ------ |
| key | Unique identifier to render array into UI in react. | number | - |
| label | To show the user which item to select. | string | - |
| value | A value which user selected, must be used for form editing also. | string | - |
| countryFlag | Country code for rendering component with `ReactCountryFlag` library. | string | - |
| slug | Used for search value in country code field. | string | - |
| countryName | Just an additional data in case backend need a country name. | string | - |

* Submitted Form Value

```json
{
  "phoneNumber": {
    "countryCode": "UA-380",
    "phoneNumber": "9857483734",
    "countryName": "Ukraine",
    "phoneCode": "+380",
    "formattedPhoneNumber": "+380 985-748-3734"
  }
}
```

* Show value in editing mode

```ts
formInstance.setFieldValue('phoneNumber', { countryCode: "UA-380", phoneNumber: '9857483734' });
// or
formInstance.setFieldsValue({
  phoneNumber: {
    countryCode: 'UA-380',
    phoneNumber: '9857483734'
  },
  // rest of field value
});
```

## FormItemUploadFile

* Snippet

```ts
import { useState } from "react";

import { Form } from "antd";
import {
  CustomButton,
  FormItemUploadFile,
  FormWrapper,
} from "../_components";

import { replaceUndefinedWithEmptyString } from "../_utils";

export const Demo = () => {
  const [form] = Form.useForm();

  const [isFormSubmitted, setIsFormSubmitted] = useState<boolean>(false);
  const onSubmitClick = () => setIsFormSubmitted(true);

  const onFinishForm = (values: any) => {
    const temp = replaceUndefinedWithEmptyString(values);
    console.log(temp);
  };

  return (
    <FormWrapper form={form} onFinishForm={onFinishForm}>
      <FormItemUploadFile
        maxCount={7}
        fileType="archive"
        maxFileSize={4}
        label="Upload File"
        name="uploadedFile"
        requiredMark={true}
        uploaderType='basic'
        cropBeforeUpload={true}
        isFormSubmitted={isFormSubmitted}
      />
      <div style={{ marginTop: 16 }}>
        <CustomButton htmlType="submit" children='Submit' colorType="success" onClick={onSubmitClick} />
      </div>
    </FormWrapper>
  );
};
```

* Uploader Config

See `uploader.config.ts` file.  This project back end use nodejs and hosted at Vercel serverless with free plan, so the default maximum file size that can be uploaded is 5MB coz the back end is using multer memory storage then upload the file to s3.  Change `isUseServerless` to `false` if using vps hosted backend, or set `serverlessMaxFileSize` to `undefined` if the serverless plan is unlimitied.  Also change the upload and delete endpoint from this file.

* Properties

| Property | Description | Type | Default
| ------ | ------ | ------ | ------ |
| maxCount | Limit the number of uploaded files.  | number | 5 |
| uploaderType | User interface for upload. | `card` / `avatar` / `basic` / `drag-and-drop` | `drag-and-drop` |
| fileType | File alias that allowed to upload.  It filter the `fileFormatData` property inside `uploader.config.ts` to check the file format and look for the `isAllowed` properti is `true`.  Only works for `uploaderType` is `basic` or `drag-and-drop` | `archive` / `document` / `image` / `audio` / `video` / `all` | `image` |
| maxFileSize | Maximum file size in MB that can be upload.  See `Uploader Config` for more detail. | number | 2 (for manually set), 5 (if not provided) |
| label | Form label | string | - |
| name | Form name, it will be shown in the form submit values | string | - |
| requiredMark | An asterix before the form label.  If set to false the form error helper won't show, only showing the `fileType` and `maxFileSize` error | boolean | true |
| cropBeforeUpload | Wether to crop image or ot.  Only active when `uploaderType` is `avatar` or `card` | boolean | false |
| isFormSubmitted | To track if the submit button is clicked, in order to show the form error helper when `requiredMark` is `true` | boolean | false |

* Uploaded File Response

Currently the backend response for uploaded file as follow

Image File Alias (also for form values)
```
{
  "fileName": "962989acd3da99e909.webp",
  "thumbnailFileName": "962989acd3da99e909.webp",
  "originalFileURL": "https://your-backend-api-base-path/images/962989acd3da99e909.webp",
  "thumbnailURL": "https://your-backend-api-base-path/images/thumbnails/962989acd3da99e909.webp"
}
```

Non Image File Alias (also for form values)
```
{
  "fileName": "e7996c8ef428a92701.7z",
  "originalFileURL": "https://your-backend-api-base-path/archives/e7996c8ef428a92701.7z"
}
```

Change the response here at `useUploader.tsx` in below snippet

```ts
const onChange = (info: UploadChangeParam) => {
  const { status } = info.file;

  let newFileList = [...info.fileList];
  newFileList = newFileList.map((file) => {
    if (file.response) {
      /** change your upload result data here */
      file.name = file.response.data?.fileName || file.response?.data?.message || fileRequirementErrorMessage(file);
      file.url = file.response.data?.originalFileURL;
      file.uid = file.response.data?.fileName;
    }

    // ... rest of code
  });

  // ... rest of code
};
```